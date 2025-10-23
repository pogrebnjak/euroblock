// Controllers/HomeController.cs
// Контроллер для обработки страниц, включая "Контакты"
using Microsoft.AspNetCore.Mvc;

namespace Euroblock.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            ViewData["Title"] = "Главная";
            return View();
        }

        public IActionResult About()
        {
            ViewData["Title"] = "О нас";
            return View();
        }

        public IActionResult Contacts()
        {
            ViewData["Title"] = "Контакты";
            return View();
        }

        public IActionResult Collections()
        {
            ViewData["Title"] = "Коллекции";
            return View();
        }

        public IActionResult B2B()
        {
            ViewData["Title"] = "Платформа B2B";
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View();
        }
    }
}