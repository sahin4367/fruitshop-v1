(function ($) {
  "use strict";

  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner(0);

  $(window).scroll(function () {
    if ($(window).width() < 992) {
      if ($(this).scrollTop() > 55) {
        $(".fixed-top").addClass("shadow");
      } else {
        $(".fixed-top").removeClass("shadow");
      }
    } else {
      if ($(this).scrollTop() > 55) {
        $(".fixed-top").addClass("shadow").css("top", -55);
      } else {
        $(".fixed-top").removeClass("shadow").css("top", 0);
      }
    }
  });

  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 2000,
    center: false,
    dots: true,
    loop: true,
    margin: 25,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      576: {
        items: 1,
      },
      768: {
        items: 1,
      },
      992: {
        items: 2,
      },
      1200: {
        items: 2,
      },
    },
  });

  $(".vegetable-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1500,
    center: false,
    dots: true,
    loop: true,
    margin: 25,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      576: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 3,
      },
      1200: {
        items: 4,
      },
    },
  });

  $(document).ready(function () {
    var $videoSrc;
    $(".btn-play").click(function () {
      $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);

    $("#videoModal").on("shown.bs.modal", function (e) {
      $("#video").attr(
        "src",
        $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0"
      );
    });

    $("#videoModal").on("hide.bs.modal", function (e) {
      $("#video").attr("src", $videoSrc);
    });
  });

  $(".quantity button").on("click", function () {
    var button = $(this);
    var oldValue = button.parent().parent().find("input").val();
    if (button.hasClass("btn-plus")) {
      var newVal = parseFloat(oldValue) + 1;
    } else {
      if (oldValue > 0) {
        var newVal = parseFloat(oldValue) - 1;
      } else {
        newVal = 0;
      }
    }
    button.parent().parent().find("input").val(newVal);
  });
  (function ($) {
  "use strict";

  // ... (Sənin mövcud kodların hamısı olduğu kimi yuxarıda qalır) ...

  /* ==========================================================================
     YENİ: SƏBƏT VƏ WISHLIST (ÜRƏK) İDARƏETMƏ MƏNTİQİ
     ========================================================================== */

  // Səhifələr arası məlumat itməsin deyə localStorage istifadə edirik
  let cart = JSON.parse(localStorage.getItem('fruitables_cart')) || [];
  let wishlist = JSON.parse(localStorage.getItem('fruitables_wishlist')) || [];

  // Səhifə yüklənəndə navbardakı sayğacları dərhal yeniləyirik
  function updateNavCounters() {
    // Səbətdəki ümumi məhsul sayını tapırıq (miqdarları cəmləyərək)
    let totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
    
    if ($("#cart-count").length > 0) {
      $("#cart-count").text(totalCartItems);
    }
    if ($("#wishlist-count").length > 0) {
      $("#wishlist-count").text(wishlist.length);
    }
  }

  // 1. SƏBƏTƏ ƏLAVƏ ET FUNKSİYASI (Qlobal əlçatan edirik)
  window.addToCart = function (id, name, price, img) {
    // Səbətdə bu məhsulun olub-olmadığını yoxlayırıq
    let existingItem = cart.find(item => item.id === id);

    if (existingItem) {
      existingItem.qty += 1; // Varsa sayını artır
    } else {
      cart.push({
        id: id,
        name: name,
        price: parseFloat(price),
        img: img,
        qty: 1
      });
    }

    // Yaddaşı və sayğacları yenilə
    localStorage.setItem('fruitables_cart', JSON.stringify(cart));
    updateNavCounters();
    
    // İstifadəçiyə vizual bildiriş
    alert(`"${name}" uğurla səbətə əlavə edildi!`);
  };

  // 2. WISHLIST (ÜRƏK) TOGGLE FUNKSİYASI (Qlobal əlçatan edirik)
  window.toggleWishlist = function (id, name, price, img, buttonElement) {
    let index = wishlist.findIndex(item => item.id === id);
    let $icon = $(buttonElement).find('i');

    if (index === -1) {
        // Siyahıya əlavə et
        wishlist.push({ id: id, name: name, price: price, img: img, inStock: true });
        
        // Düyməni qırmızı, ürəyi ağ və dolu edirik
        $(buttonElement).css({'background-color': '#dc3545', 'border-color': '#dc3545'});
        $icon.removeClass('far').addClass('fas').css('color', 'white');
    } else {
        // Siyahıdan sil
        wishlist.splice(index, 1);
        
        // Düyməni yenidən ilkin ağ-yaşıl halına qaytarırıq
        $(buttonElement).css({'background-color': 'white', 'border-color': '#81c408'});
        $icon.removeClass('fas').addClass('far').css('color', '#81c408');
    }

    localStorage.setItem('fruitables_wishlist', JSON.stringify(wishlist));
    updateNavCounters();
};

// Səhifə ilk açılanda yaddaşda olanları ana səhifədə qırmızı rəngdə saxlamaq üçün:
function checkActiveWishlistItems() {
    $('.wishlist-btn').each(function () {
        let btn = $(this);
        let onclickAttr = btn.attr('onclick');
        if (onclickAttr) {
            let match = onclickAttr.match(/toggleWishlist\(\s*(\d+)/);
            if (match) {
                let id = parseInt(match[1]);
                if (wishlist.some(item => item.id === id)) {
                    btn.css({'background-color': '#dc3545', 'border-color': '#dc3545'});
                    btn.find('i').removeClass('far').addClass('fas').css('color', 'white');
                }
            }
        }
    });
}

  // Bütün sənəd hazır olduqda işə salınacaqlar
  $(document).ready(function () {
    updateNavCounters();
    checkActiveWishlistItems();
  });

})(jQuery);
})(jQuery);
