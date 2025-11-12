#!/usr/bin/env python3
"""
Comprehensive Backend API Testing Script
Tests all endpoints for functionality and error handling
"""

import requests
import json
from datetime import datetime
from colorama import init, Fore, Style

init(autoreset=True)

BASE_URL = "http://localhost:8001"
API_URL = f"{BASE_URL}/api"

class EndpointTester:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.auth_token = None
    
    def log_success(self, message):
        print(f"{Fore.GREEN}✅ {message}{Style.RESET_ALL}")
        self.passed += 1
    
    def log_failure(self, message):
        print(f"{Fore.RED}❌ {message}{Style.RESET_ALL}")
        self.failed += 1
    
    def log_info(self, message):
        print(f"{Fore.CYAN}ℹ️  {message}{Style.RESET_ALL}")
    
    def test_endpoint(self, method, endpoint, expected_status=200, **kwargs):
        """Test a single endpoint"""
        try:
            url = f"{API_URL}{endpoint}"
            self.log_info(f"Testing {method} {endpoint}")
            
            headers = kwargs.get('headers', {})
            if self.auth_token:
                headers['Authorization'] = f'Bearer {self.auth_token}'
            
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, headers=headers, json=kwargs.get('json'), timeout=10)
            elif method == 'PATCH':
                response = requests.patch(url, headers=headers, json=kwargs.get('json'), timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)
            else:
                self.log_failure(f"Unknown method: {method}")
                return None
            
            if response.status_code == expected_status:
                self.log_success(f"{method} {endpoint} returned {response.status_code}")
                return response.json()
            else:
                self.log_failure(f"{method} {endpoint} returned {response.status_code}, expected {expected_status}")
                try:
                    print(f"  Response: {json.dumps(response.json(), indent=2)}")
                except:
                    print(f"  Response: {response.text}")
                return None
        
        except Exception as e:
            self.log_failure(f"{method} {endpoint} raised exception: {str(e)}")
            return None
    
    def run_tests(self):
        """Run all endpoint tests"""
        print(f"\n{Fore.YELLOW}{'='*60}")
        print(f"CyberGenie Backend API Tests")
        print(f"{'='*60}{Style.RESET_ALL}\n")
        
        # Test 1: Root endpoint
        print(f"\n{Fore.YELLOW}--- Testing Core Endpoints ---{Style.RESET_ALL}")
        self.test_endpoint('GET', '/')
        
        # Test 2: Health check
        health = self.test_endpoint('GET', '/health')
        if health:
            print(f"  Database: {health.get('database')}")
            print(f"  WebSocket connections: {health.get('websocket_connections')}")
            print(f"  Background tasks: {health.get('background_tasks')}")
        
        # Test 3: Stats endpoints
        print(f"\n{Fore.YELLOW}--- Testing Stats Endpoints ---{Style.RESET_ALL}")
        stats = self.test_endpoint('GET', '/stats')
        if stats:
            print(f"  Users protected: {stats.get('users_protected')}")
            print(f"  Threats detected: {stats.get('threats_detected')}")
        
        live_stats = self.test_endpoint('GET', '/stats/live')
        if live_stats:
            print(f"  Active threats: {live_stats.get('active_threats')}")
        
        # Test 4: Threats endpoints
        print(f"\n{Fore.YELLOW}--- Testing Threats Endpoints ---{Style.RESET_ALL}")
        threats = self.test_endpoint('GET', '/threats/live?limit=5')
        if threats:
            print(f"  Threats count: {threats.get('count')}")
        
        activity = self.test_endpoint('GET', '/threats/activity?hours=24')
        if activity:
            print(f"  Total threats: {activity.get('total_threats')}")
            print(f"  Blocked: {activity.get('blocked')}")
        
        global_threats = self.test_endpoint('GET', '/threats/global')
        if global_threats:
            print(f"  Countries: {global_threats.get('total_countries')}")
        
        # Test 5: Scanning endpoints
        print(f"\n{Fore.YELLOW}--- Testing Scanning Endpoints ---{Style.RESET_ALL}")
        
        # Test safe URL
        scan_result = self.test_endpoint('POST', '/scan/url', json={'url': 'https://google.com'})
        if scan_result:
            print(f"  Scan ID: {scan_result.get('scan_id')}")
            print(f"  Is safe: {scan_result.get('is_safe')}")
            print(f"  Risk score: {scan_result.get('risk_score')}")
            scan_id = scan_result.get('scan_id')
            
            # Test getting scan result
            self.test_endpoint('GET', f'/scan/{scan_id}')
        
        # Test potentially unsafe URL
        suspicious_scan = self.test_endpoint('POST', '/scan/url', json={'url': 'http://192.168.1.1/login-verify-account.php'})
        if suspicious_scan:
            print(f"  Suspicious URL risk score: {suspicious_scan.get('risk_score')}")
            print(f"  Threats found: {len(suspicious_scan.get('threats_found', []))}")
        
        # Test scan history
        history = self.test_endpoint('GET', '/scan/history?limit=5')
        if history:
            print(f"  Scan history count: {history.get('count')}")
        
        # Test 6: Analytics endpoints
        print(f"\n{Fore.YELLOW}--- Testing Analytics Endpoints ---{Style.RESET_ALL}")
        self.test_endpoint('GET', '/analytics/realtime?timeframe=1h')
        self.test_endpoint('GET', '/analytics/security')
        self.test_endpoint('GET', '/analytics/engagement')
        
        # Test 7: Authentication endpoints
        print(f"\n{Fore.YELLOW}--- Testing Authentication Endpoints ---{Style.RESET_ALL}")
        
        # Register new user
        test_email = f"test_{datetime.now().timestamp()}@cybergenie.test"
        test_password = "TestPassword123!"
        
        register_result = self.test_endpoint('POST', '/auth/register', json={
            'email': test_email,
            'password': test_password,
            'full_name': 'Test User'
        })
        
        if register_result:
            self.auth_token = register_result.get('access_token')
            print(f"  Registered user: {register_result.get('user', {}).get('email')}")
            
            # Test getting current user
            me = self.test_endpoint('GET', '/auth/me')
            if me:
                print(f"  Current user: {me.get('email')}")
            
            # Test logout
            self.test_endpoint('POST', '/auth/logout')
            
            # Test login
            login_result = self.test_endpoint('POST', '/auth/login', json={
                'email': test_email,
                'password': test_password
            })
            if login_result:
                self.auth_token = login_result.get('access_token')
                print(f"  Logged in successfully")
        
        # Test 8: Alerts endpoints (require authentication)
        print(f"\n{Fore.YELLOW}--- Testing Alerts Endpoints ---{Style.RESET_ALL}")
        
        if self.auth_token:
            # Get alerts
            self.test_endpoint('GET', '/alerts?limit=10')
            
            # Create alert
            alert_result = self.test_endpoint('POST', '/alerts', json={
                'type': 'security',
                'severity': 'high',
                'message': 'Test security alert',
                'data': {'source': 'test'}
            })
            
            if alert_result:
                alert_id = alert_result.get('id')
                print(f"  Created alert: {alert_id}")
                
                # Acknowledge alert
                self.test_endpoint('PATCH', f'/alerts/{alert_id}/acknowledge')
                
                # Acknowledge all alerts
                self.test_endpoint('POST', '/alerts/acknowledge-all')
        else:
            self.log_info("Skipping alerts tests (no auth token)")
        
        # Test 9: Error handling
        print(f"\n{Fore.YELLOW}--- Testing Error Handling ---{Style.RESET_ALL}")
        
        # Test invalid URL scan
        self.test_endpoint('POST', '/scan/url', expected_status=422, json={'url': ''})
        
        # Test invalid scan ID
        self.test_endpoint('GET', '/scan/invalid-uuid', expected_status=400)
        
        # Test non-existent scan
        self.test_endpoint('GET', '/scan/00000000-0000-0000-0000-000000000000', expected_status=404)
        
        # Test invalid authentication
        old_token = self.auth_token
        self.auth_token = 'invalid_token'
        self.test_endpoint('GET', '/auth/me', expected_status=401)
        self.auth_token = old_token
        
        # Print summary
        print(f"\n{Fore.YELLOW}{'='*60}")
        print(f"Test Summary")
        print(f"{'='*60}{Style.RESET_ALL}")
        print(f"{Fore.GREEN}Passed: {self.passed}{Style.RESET_ALL}")
        print(f"{Fore.RED}Failed: {self.failed}{Style.RESET_ALL}")
        total = self.passed + self.failed
        success_rate = (self.passed / total * 100) if total > 0 else 0
        print(f"Success Rate: {success_rate:.1f}%\n")
        
        return self.failed == 0

if __name__ == "__main__":
    tester = EndpointTester()
    success = tester.run_tests()
    exit(0 if success else 1)
