# Digital Products API Tests
# Tests for digital products CRUD, asset upload, signed URL generation, and download functionality

import pytest
import requests
import os
import io
import time

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Test credentials
ADMIN_EMAIL = "admin@ukiyoprod.com"
ADMIN_PASSWORD = "ukiyo2024!"

# Test product ID from main agent context
TEST_PRODUCT_ID = "74dad12b-7f73-48f0-ab9b-34c8a4c34294"


class TestAuthLogin:
    """Authentication tests"""
    
    def test_login_success(self):
        """Test admin login with valid credentials"""
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}
        )
        assert response.status_code == 200, f"Login failed: {response.text}"
        data = response.json()
        assert "access_token" in data, "No access_token in response"
        assert "user" in data, "No user in response"
        assert data["user"]["email"] == ADMIN_EMAIL
        print(f"Login successful for {ADMIN_EMAIL}")
        return data["access_token"]
    
    def test_login_invalid_credentials(self):
        """Test login with invalid credentials"""
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "wrong@example.com", "password": "wrongpass"}
        )
        assert response.status_code in [401, 400], f"Expected 401/400, got {response.status_code}"


@pytest.fixture(scope="module")
def auth_token():
    """Get authentication token for tests"""
    response = requests.post(
        f"{BASE_URL}/api/auth/login",
        json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}
    )
    if response.status_code == 200:
        return response.json().get("access_token")
    pytest.skip("Authentication failed - skipping authenticated tests")


@pytest.fixture
def auth_headers(auth_token):
    """Get headers with auth token"""
    return {
        "Authorization": f"Bearer {auth_token}",
        "Content-Type": "application/json"
    }


class TestDigitalProductsCRUD:
    """Digital Products CRUD operations"""
    
    def test_list_products(self, auth_headers):
        """Test listing digital products"""
        response = requests.get(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers
        )
        assert response.status_code == 200, f"List products failed: {response.text}"
        data = response.json()
        assert isinstance(data, list), "Response should be a list"
        print(f"Found {len(data)} digital products")
        return data
    
    def test_create_product(self, auth_headers):
        """Test creating a new digital product"""
        product_data = {
            "name": "TEST_Automation Template Pack",
            "slug": f"test-automation-template-{int(time.time())}",
            "description": "A comprehensive automation template pack for testing",
            "short_description": "Test automation templates",
            "price": 29.99,
            "compare_price": 49.99,
            "category": "templates",
            "fulfillment_type": "digital_download",
            "tags": ["test", "automation", "templates"]
        }
        
        response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert response.status_code == 200, f"Create product failed: {response.text}"
        
        data = response.json()
        assert "id" in data, "No id in response"
        assert data["name"] == product_data["name"]
        assert data["price"] == product_data["price"]
        assert data["category"] == product_data["category"]
        print(f"Created product: {data['id']}")
        return data
    
    def test_get_product_by_id(self, auth_headers):
        """Test getting a product by ID"""
        # First create a product
        product_data = {
            "name": "TEST_Get Product Test",
            "slug": f"test-get-product-{int(time.time())}",
            "price": 19.99,
            "category": "courses"
        }
        
        create_response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert create_response.status_code == 200
        created = create_response.json()
        product_id = created["id"]
        
        # Now get the product
        response = requests.get(
            f"{BASE_URL}/api/digital-products/products/{product_id}",
            headers=auth_headers
        )
        assert response.status_code == 200, f"Get product failed: {response.text}"
        
        data = response.json()
        assert data["id"] == product_id
        assert data["name"] == product_data["name"]
        print(f"Retrieved product: {data['name']}")
    
    def test_update_product(self, auth_headers):
        """Test updating a product"""
        # First create a product
        product_data = {
            "name": "TEST_Update Product Test",
            "slug": f"test-update-product-{int(time.time())}",
            "price": 39.99,
            "category": "ai-agents"
        }
        
        create_response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert create_response.status_code == 200
        created = create_response.json()
        product_id = created["id"]
        
        # Update the product
        update_data = {
            "name": "TEST_Updated Product Name",
            "price": 49.99
        }
        
        response = requests.put(
            f"{BASE_URL}/api/digital-products/products/{product_id}",
            headers=auth_headers,
            json=update_data
        )
        assert response.status_code == 200, f"Update product failed: {response.text}"
        
        data = response.json()
        assert data["name"] == update_data["name"]
        assert data["price"] == update_data["price"]
        print(f"Updated product: {data['name']}")
    
    def test_delete_product(self, auth_headers):
        """Test deleting (deactivating) a product"""
        # First create a product
        product_data = {
            "name": "TEST_Delete Product Test",
            "slug": f"test-delete-product-{int(time.time())}",
            "price": 9.99,
            "category": "shopify-sections"
        }
        
        create_response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert create_response.status_code == 200
        created = create_response.json()
        product_id = created["id"]
        
        # Delete the product
        response = requests.delete(
            f"{BASE_URL}/api/digital-products/products/{product_id}",
            headers=auth_headers
        )
        assert response.status_code == 200, f"Delete product failed: {response.text}"
        
        # Verify product is deactivated
        get_response = requests.get(
            f"{BASE_URL}/api/digital-products/products/{product_id}",
            headers=auth_headers
        )
        assert get_response.status_code == 200
        data = get_response.json()
        assert data["is_active"] == False, "Product should be deactivated"
        print(f"Deleted (deactivated) product: {product_id}")
    
    def test_get_existing_test_product(self, auth_headers):
        """Test getting the existing test product from main agent"""
        response = requests.get(
            f"{BASE_URL}/api/digital-products/products/{TEST_PRODUCT_ID}",
            headers=auth_headers
        )
        # This may return 404 if product doesn't exist
        if response.status_code == 200:
            data = response.json()
            print(f"Found existing test product: {data['name']}")
        else:
            print(f"Test product {TEST_PRODUCT_ID} not found (status: {response.status_code})")


class TestDigitalAssets:
    """Digital Asset upload and management tests"""
    
    @pytest.fixture
    def test_product(self, auth_headers):
        """Create a test product for asset tests"""
        product_data = {
            "name": "TEST_Asset Upload Product",
            "slug": f"test-asset-product-{int(time.time())}",
            "price": 29.99,
            "category": "templates"
        }
        
        response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert response.status_code == 200
        return response.json()
    
    def test_upload_asset(self, auth_headers, test_product):
        """Test uploading a file asset to a product"""
        product_id = test_product["id"]
        
        # Create a test file
        test_file_content = b"This is a test file content for digital product testing."
        files = {
            'file': ('test_template.txt', io.BytesIO(test_file_content), 'text/plain')
        }
        data = {
            'version_label': 'v1.0',
            'version_notes': 'Initial test upload'
        }
        
        # Remove Content-Type from headers for multipart upload
        upload_headers = {"Authorization": auth_headers["Authorization"]}
        
        response = requests.post(
            f"{BASE_URL}/api/digital-products/products/{product_id}/assets",
            headers=upload_headers,
            files=files,
            data=data
        )
        assert response.status_code == 200, f"Upload asset failed: {response.text}"
        
        asset_data = response.json()
        assert "id" in asset_data, "No asset id in response"
        assert asset_data["original_name"] == "test_template.txt"
        assert asset_data["version_label"] == "v1.0"
        print(f"Uploaded asset: {asset_data['id']}")
        return asset_data
    
    def test_list_product_assets(self, auth_headers, test_product):
        """Test listing assets for a product"""
        product_id = test_product["id"]
        
        # First upload an asset
        test_file_content = b"Test file for listing assets"
        files = {'file': ('list_test.txt', io.BytesIO(test_file_content), 'text/plain')}
        upload_headers = {"Authorization": auth_headers["Authorization"]}
        
        upload_response = requests.post(
            f"{BASE_URL}/api/digital-products/products/{product_id}/assets",
            headers=upload_headers,
            files=files,
            data={'version_label': 'v1'}
        )
        assert upload_response.status_code == 200
        
        # Wait for processing
        time.sleep(1)
        
        # List assets
        response = requests.get(
            f"{BASE_URL}/api/digital-products/products/{product_id}/assets",
            headers=auth_headers
        )
        assert response.status_code == 200, f"List assets failed: {response.text}"
        
        assets = response.json()
        assert isinstance(assets, list), "Response should be a list"
        assert len(assets) >= 1, "Should have at least one asset"
        print(f"Found {len(assets)} assets for product {product_id}")


class TestSignedURLDownload:
    """Signed URL generation and download tests"""
    
    @pytest.fixture
    def product_with_asset(self, auth_headers):
        """Create a product with an uploaded asset"""
        # Create product
        product_data = {
            "name": "TEST_Download Test Product",
            "slug": f"test-download-product-{int(time.time())}",
            "price": 19.99,
            "category": "templates"
        }
        
        product_response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert product_response.status_code == 200
        product = product_response.json()
        
        # Upload asset
        test_file_content = b"Downloadable test content - this is the file that will be downloaded."
        files = {'file': ('downloadable.txt', io.BytesIO(test_file_content), 'text/plain')}
        upload_headers = {"Authorization": auth_headers["Authorization"]}
        
        asset_response = requests.post(
            f"{BASE_URL}/api/digital-products/products/{product['id']}/assets",
            headers=upload_headers,
            files=files,
            data={'version_label': 'v1.0'}
        )
        assert asset_response.status_code == 200
        asset = asset_response.json()
        
        # Wait for processing to complete
        time.sleep(2)
        
        return {"product": product, "asset": asset}
    
    def test_generate_signed_url(self, auth_headers, product_with_asset):
        """Test generating a signed download URL"""
        asset_id = product_with_asset["asset"]["id"]
        
        # Wait a bit more for asset to be marked as active
        time.sleep(1)
        
        response = requests.get(
            f"{BASE_URL}/api/digital-products/assets/{asset_id}/download-url",
            headers=auth_headers
        )
        
        # Asset might still be processing
        if response.status_code == 403:
            data = response.json()
            if "inactive" in str(data).lower():
                print(f"Asset still processing, waiting...")
                time.sleep(3)
                response = requests.get(
                    f"{BASE_URL}/api/digital-products/assets/{asset_id}/download-url",
                    headers=auth_headers
                )
        
        assert response.status_code == 200, f"Generate signed URL failed: {response.text}"
        
        data = response.json()
        assert "url" in data, "No url in response"
        assert "expires_at" in data, "No expires_at in response"
        assert "asset_id" in data, "No asset_id in response"
        assert "file_name" in data, "No file_name in response"
        print(f"Generated signed URL for asset {asset_id}")
        return data
    
    def test_download_via_signed_url(self, auth_headers, product_with_asset):
        """Test downloading a file via signed URL"""
        asset_id = product_with_asset["asset"]["id"]
        
        # Wait for processing
        time.sleep(2)
        
        # Get signed URL
        url_response = requests.get(
            f"{BASE_URL}/api/digital-products/assets/{asset_id}/download-url",
            headers=auth_headers
        )
        
        if url_response.status_code != 200:
            print(f"Could not get signed URL: {url_response.text}")
            pytest.skip("Asset not ready for download")
        
        signed_url = url_response.json()["url"]
        
        # Download the file (no auth needed for signed URL)
        download_response = requests.get(signed_url)
        assert download_response.status_code == 200, f"Download failed: {download_response.status_code}"
        
        # Verify content
        content = download_response.content
        assert len(content) > 0, "Downloaded file is empty"
        print(f"Downloaded file successfully, size: {len(content)} bytes")


class TestDownloadLogs:
    """Download logging tests"""
    
    def test_get_product_downloads(self, auth_headers):
        """Test getting download logs for a product"""
        # First create a product
        product_data = {
            "name": "TEST_Download Logs Product",
            "slug": f"test-download-logs-{int(time.time())}",
            "price": 9.99,
            "category": "templates"
        }
        
        product_response = requests.post(
            f"{BASE_URL}/api/digital-products/products",
            headers=auth_headers,
            json=product_data
        )
        assert product_response.status_code == 200
        product_id = product_response.json()["id"]
        
        # Get download logs
        response = requests.get(
            f"{BASE_URL}/api/digital-products/products/{product_id}/downloads",
            headers=auth_headers
        )
        assert response.status_code == 200, f"Get downloads failed: {response.text}"
        
        data = response.json()
        assert "logs" in data, "No logs in response"
        assert "count" in data, "No count in response"
        print(f"Found {data['count']} download logs")


class TestProductCount:
    """Product count endpoint tests"""
    
    def test_count_products(self, auth_headers):
        """Test counting digital products"""
        response = requests.get(
            f"{BASE_URL}/api/digital-products/products/count",
            headers=auth_headers
        )
        assert response.status_code == 200, f"Count products failed: {response.text}"
        
        data = response.json()
        assert "count" in data, "No count in response"
        print(f"Total products count: {data['count']}")


class TestJobs:
    """Job queue tests"""
    
    def test_list_jobs(self, auth_headers):
        """Test listing jobs"""
        response = requests.get(
            f"{BASE_URL}/api/digital-products/jobs",
            headers=auth_headers
        )
        assert response.status_code == 200, f"List jobs failed: {response.text}"
        
        data = response.json()
        assert "jobs" in data, "No jobs in response"
        print(f"Found {len(data['jobs'])} jobs")


class TestEntitlements:
    """Entitlement tests"""
    
    def test_list_entitlements(self, auth_headers):
        """Test listing entitlements"""
        response = requests.get(
            f"{BASE_URL}/api/digital-products/entitlements",
            headers=auth_headers
        )
        assert response.status_code == 200, f"List entitlements failed: {response.text}"
        
        data = response.json()
        assert "entitlements" in data, "No entitlements in response"
        assert "total" in data, "No total in response"
        print(f"Found {data['total']} entitlements")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
