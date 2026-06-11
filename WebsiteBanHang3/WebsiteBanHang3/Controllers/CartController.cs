using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using WebsiteBanHang3.Models;
using WebsiteBanHang3.Repositories;

namespace WebsiteBanHang3.Controllers
{
    public class CartController : Controller
    {
        private readonly IProductRepository _productRepository;

        public CartController(IProductRepository productRepository)
        {
            _productRepository = productRepository;
        }

        public async Task<IActionResult> AddToCart(int productId)
        {
            var product = await _productRepository.GetByIdAsync(productId);

            if (product == null)
                return NotFound();

            var cart = GetCart();

            var existingItem =
                cart.FirstOrDefault(c => c.ProductId == productId);

            if (existingItem != null)
            {
                existingItem.Quantity++;
            }
            else
            {
                cart.Add(new Cart
                {
                    ProductId = product.Id,
                    ProductName = product.Name,
                    Price = product.Price,
                    Quantity = 1,
                    ImageUrl = product.ImageUrl
                });
            }

            SaveCart(cart);

            return RedirectToAction("Index");
        }

        public IActionResult Index()
        {
            var cart = GetCart();
            return View(cart);
        }

        public IActionResult Remove(int productId)
        {
            var cart = GetCart();

            var item =
                cart.FirstOrDefault(x => x.ProductId == productId);

            if (item != null)
            {
                cart.Remove(item);
            }

            SaveCart(cart);

            return RedirectToAction("Index");
        }

        private List<Cart> GetCart()
        {
            var session =
                HttpContext.Session.GetString("Cart");

            if (string.IsNullOrEmpty(session))
                return new List<Cart>();

            return JsonConvert.DeserializeObject<List<Cart>>(session)
                   ?? new List<Cart>();
        }

        private void SaveCart(List<Cart> cart)
        {
            HttpContext.Session.SetString(
                "Cart",
                JsonConvert.SerializeObject(cart)
            );
        }
    }
}