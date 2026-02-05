"""
Test Public Shop API Endpoints
Tests the public endpoints for shop pages that don't require authentication
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestPublicProductsAPI:
    """Tests for GET /api/digital-products/public/products endpoint"""
    
    def test_list_public_products_no_auth(self):
        """Public products endpoint should work without authentication"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products")
        assert response.status_code == 200
        
        products = response.json()
        assert isinstance(products, list)
        print(f"Found {len(products)} public products")
    
    def test_list_public_products_returns_active_only(self):
        """Public endpoint should only return active products"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products")
        assert response.status_code == 200
        
        products = response.json()
        for product in products:
            assert product.get("is_active") == True, f"Product {product.get('name')} should be active"
    
    def test_filter_by_category_templates(self):
        """Filter products by templates category"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products?category=templates")
        assert response.status_code == 200
        
        products = response.json()
        print(f"Found {len(products)} template products")
        
        for product in products:
            assert product.get("category") == "templates", f"Product {product.get('name')} should be in templates category"
    
    def test_filter_by_category_courses(self):
        """Filter products by courses category"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products?category=courses")
        assert response.status_code == 200
        
        products = response.json()
        print(f"Found {len(products)} course products")
        
        for product in products:
            assert product.get("category") == "courses", f"Product {product.get('name')} should be in courses category"
    
    def test_filter_by_category_ai_agents(self):
        """Filter products by ai-agents category"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products?category=ai-agents")
        assert response.status_code == 200
        
        products = response.json()
        print(f"Found {len(products)} AI agent products")
        
        for product in products:
            assert product.get("category") == "ai-agents", f"Product {product.get('name')} should be in ai-agents category"
    
    def test_filter_by_category_shopify_sections(self):
        """Filter products by shopify-sections category"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products?category=shopify-sections")
        assert response.status_code == 200
        
        products = response.json()
        print(f"Found {len(products)} shopify section products")
        # May be empty if no products in this category
    
    def test_pagination_limit(self):
        """Test pagination with limit parameter"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=5")
        assert response.status_code == 200
        
        products = response.json()
        assert len(products) <= 5, "Should return at most 5 products"
    
    def test_pagination_skip(self):
        """Test pagination with skip parameter"""
        # Get first page
        response1 = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=2&skip=0")
        assert response1.status_code == 200
        products1 = response1.json()
        
        # Get second page
        response2 = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=2&skip=2")
        assert response2.status_code == 200
        products2 = response2.json()
        
        # Products should be different (if there are enough products)
        if len(products1) > 0 and len(products2) > 0:
            ids1 = {p.get("id") for p in products1}
            ids2 = {p.get("id") for p in products2}
            assert ids1.isdisjoint(ids2), "Paginated results should not overlap"
    
    def test_product_response_structure(self):
        """Verify product response has expected fields"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=1")
        assert response.status_code == 200
        
        products = response.json()
        if len(products) > 0:
            product = products[0]
            
            # Required fields
            assert "id" in product, "Product should have id"
            assert "name" in product, "Product should have name"
            assert "slug" in product, "Product should have slug"
            assert "category" in product, "Product should have category"
            assert "price" in product, "Product should have price"
            assert "is_active" in product, "Product should have is_active"
            
            # Data types
            assert isinstance(product["name"], str)
            assert isinstance(product["price"], (int, float))
            assert isinstance(product["is_active"], bool)


class TestPublicProductBySlug:
    """Tests for GET /api/digital-products/public/products/{slug} endpoint"""
    
    def test_get_product_by_slug(self):
        """Get a single product by slug"""
        # First get a product to know a valid slug
        list_response = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=1")
        assert list_response.status_code == 200
        products = list_response.json()
        
        if len(products) > 0:
            slug = products[0].get("slug")
            
            response = requests.get(f"{BASE_URL}/api/digital-products/public/products/{slug}")
            assert response.status_code == 200
            
            product = response.json()
            assert product.get("slug") == slug
            print(f"Successfully fetched product: {product.get('name')}")
    
    def test_get_product_by_id(self):
        """Get a single product by ID"""
        # First get a product to know a valid ID
        list_response = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=1")
        assert list_response.status_code == 200
        products = list_response.json()
        
        if len(products) > 0:
            product_id = products[0].get("id")
            
            response = requests.get(f"{BASE_URL}/api/digital-products/public/products/{product_id}")
            assert response.status_code == 200
            
            product = response.json()
            assert product.get("id") == product_id
    
    def test_get_nonexistent_product(self):
        """Getting a non-existent product should return 404"""
        response = requests.get(f"{BASE_URL}/api/digital-products/public/products/nonexistent-product-slug-12345")
        assert response.status_code == 404


class TestSearchFunctionality:
    """Tests for search functionality in public products endpoint"""
    
    def test_search_by_name(self):
        """Search products by name"""
        # First get a product name to search for
        list_response = requests.get(f"{BASE_URL}/api/digital-products/public/products?limit=1")
        products = list_response.json()
        
        if len(products) > 0:
            # Search for part of the product name
            search_term = products[0].get("name", "")[:5]
            if search_term:
                response = requests.get(f"{BASE_URL}/api/digital-products/public/products?search={search_term}")
                assert response.status_code == 200
                
                results = response.json()
                print(f"Search for '{search_term}' returned {len(results)} results")


class TestCORSHeaders:
    """Tests for CORS headers on public endpoints"""
    
    def test_cors_headers_on_get_request(self):
        """Public GET endpoints should be accessible from frontend"""
        response = requests.get(
            f"{BASE_URL}/api/digital-products/public/products",
            headers={"Origin": "https://media-platform-179.preview.emergentagent.com"}
        )
        # GET request should work
        assert response.status_code == 200
        # Note: CORS headers are typically added by the server/proxy, not tested here


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
