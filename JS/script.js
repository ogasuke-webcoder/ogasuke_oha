// .on("click", クリックされたときの処理を実行する
jQuery("#js-drawer-icon").on("click", function (e) {
  e.preventDefault();
  // ハンバーガーメニューボタンにクラスを付与
  jQuery("#js-drawer-icon").toggleClass("is-checked");
  // ドロワーコンテンツにクラスを付与
  jQuery("#js-drawer-content").toggleClass("is-checked");
});

jQuery('#js-drawer-content a[href^="#"]').on("click", function (e) {
  // #js-drawer-content内のリンクがクリックされたとき、下記のクラスを剥奪することでハンバーガーアイコンに戻し、ドロワーを閉じる。
  jQuery("#js-drawer-icon").removeClass("is-checked");
  jQuery("#js-drawer-content").removeClass("is-checked");
});

// const drawerIcon = document.querySelector("#js-drawer-icon");
// const drawerContent = document.querySelector("#js-drawer-content");

// if (drawerIcon) {
//   drawerIcon.addEventListener("click", function (e) {
//     e.preventDefault();
//     drawerIcon.classList.toggle("is-checked");
//     drawerContent.classList.toggle("is-checked");
//   });
// }

// Q&Aセクションアコーディオン
// .js-accordionがクリックされたら処理を実行
jQuery(".js-accordion").on("click", function (e) {
  // ブラウザのデフォルトの動作をキャンセル
  e.preventDefault();

  if (jQuery(this).parent().hasClass("is-open")) {
    // クリックされた要素がis-openクラスを持っている場合
    // is-openクラスを削除
    jQuery(this).parent().removeClass("is-open");
    jQuery(this).next().slideUp();
  } else {
    // クリックされた要素がis-openクラスを持っていない場合
    // is-openクラスを追加
    jQuery(this).parent().addClass("is-open");
    jQuery(this).next().slideDown();
  }
});

// swiper
// 自分で当てなおしたidやクラス名を使うこと。※動作不全防止のため
const swiper = new Swiper("#js-gallery-swiper", {
  // .gallery__swiperのpadding分、離す事で次のスライダーカードを画面外に配置
  spaceBetween: 82,
  // Optional parameters
  loop: true,

  // If we need pagination
  pagination: {
    el: "#js-gallery-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: "#js-gallery-next",
    prevEl: "#js-gallery-prev",
  },
});

// モーダルウィンドウの開閉※jQueryの場合
// モーダルを開く
jQuery("#js-modal-open").on("click", function (e) {
  e.preventDefault();
  // showModal() モーダルを表示するメソッド ※モーダルの背景クリックをキャンセルするので、show()よりもモーダルに向いている。
  jQuery("#js-about-modal")[0].showModal();
});
// モーダルを閉じる
jQuery(".js-modal-close").on("click", function (e) {
  e.preventDefault();
  // showModal() モーダルを表示するメソッド ※モーダルの背景クリックをキャンセルするので、show()よりもモーダルに向いている。
  jQuery("#js-about-modal")[0].close();
});

// // モーダルウィンドウの開閉※Javascriptの場合
// const modalOpenItems = document.querySelectorAll("#js-modal-open");
// const modalCloseItems = document.querySelectorAll(".js-modal-close");
// const aboutModal = document.querySelector("#js-about-modal");
// // モーダルを開く
// modalOpenItems.forEach(function (modalOpenItem) {
//   modalOpenItem.addEventListener("click", function (e) {
//     e.preventDefault();

//     if (aboutModal) {
//       aboutModal.showModal();
//     }
//   });
// });
// // モーダルを閉じる
// modalCloseItems.forEach(function (modalCloseItem) {
//   modalCloseItem.addEventListener("click", function (e) {
//     e.preventDefault();

//     if (aboutModal) {
//       aboutModal.close();
//     }
//   });
// });

// スムーススクロール
// ('a[href^="#"]').on("click", function (e) {}) ⇒ href属性の先頭の文字が"#"の要素がクリックされたときに動作する。
jQuery('a[href^="#"]').on("click", function (e) {
  const speed = 300; // スクロールの速さ（ミリ秒単位）
  // クリックされた要素のhref属性の値を取得
  const id = jQuery(this).attr("href");
  // htmlタグの一番上までスクロールするための処理
  const target = jQuery("#" == id ? "html" : id);
  // クリックされた要素のポジションを取得し、その要素の一番上までスクロールするための処理
  const position = jQuery(target).offset().top;
  jQuery("html, body").animate(
    {
      scrollTop: position, // スクロールする位置※position変数で取得した値
    },
    speed, // スクロールの速さ※speed変数で指定した値
    "swing" // スクロールのイージング効果 swing or linear
  );
});

// topへ戻るボタンの表示・非表示
// jQueryの場合の記述
jQuery(window).on("scroll", function () {
  // ウィンドウの一番上から100px以上スクロールしたら、#js-pagetopにis-showクラスを付与
  if (100 < jQuery(window).scrollTop()) {
    jQuery("#js-pagetop").addClass("is-show");
  } else {
    // スクロールがウィンドウの一番上から100px未満のときは、#js-pagetopからis-showクラスを削除
    jQuery("#js-pagetop").removeClass("is-show");
  }
});

// // javascriptの場合の記述
// const pageTop = document.querySelector("#js-pagetop");
// window.addEventListener("scroll", function () {
//   if (100 < window.scrollY) {
//     pageTop.classList.add("is-show");
//   } else {
//     pageTop.classList.remove("is-show");
//   }
// });

// // スクロールしたときに要素をフワッと表示させる
// // IntersectionObserver という監視オブジェクトを生成しています。
// // 引数に「コールバック関数」を渡す。この関数は、監視対象の要素が画面に入ったり出たりしたときに自動的に呼ばれる。
// // コールバック関数は entries という配列を受け取る。
// // entries の中には「監視している各要素が今どういう状態か」を表す IntersectionObserverEntry オブジェクト が入っています。
// const intersectionObserver = new IntersectionObserver(function (entries) {
//   // entries の中には複数の監視対象がある可能性があるので、forEach で1つずつ処理しています。
//   entries.forEach(function (entry) {
//     if (entry.isIntersecting) {
//       // entry.target は 「いま観察されている要素そのもの」 を指します。
//       // 要素が表示領域に入ったら、is-in-viewクラスを付与
//       entry.target.classList.add("is-in-view");
//     } else {
//       // 要素が表示領域から外れたら、is-in-viewクラスを削除※画面上の表示をリセット
//       // 表示リセットが不要であれば、else以下の記述はコメントアウト
//       // entry.target.classList.remove("is-in-view");
//     }
//   });
// });
// // document.querySelectorAll(".js-in-view")
// //HTML 内にある クラス名が js-in-view の要素すべて を取得します。
// const inViewItems = document.querySelectorAll(".js-in-view");
// // inViewItems に入っている複数の要素を1つずつ取り出して処理します。
// inViewItems.forEach(function (inViewItem) {
//   // 取り出した各要素を IntersectionObserver に登録（監視開始） します。
//   // これで「その要素が画面に入ったかどうか」を監視できるようになります。
//   intersectionObserver.observe(inViewItem);
// });

const intersectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    // 監視対象が表示領域に入った時、is-in-viewクラスを付与
    if (entry.isIntersecting) {
      entry.target.classList.add("is-in-view");
    } else {
      // 監視対象が表示領域から外れた時、is-in-viewクラスを削除※画面上の表示をリセット
      entry.target.classList.remove("is-in-view");
    }
  });
});

// 上記のJavascriptを適用するための監視対象を指定
// HTML内にあるクラス名がjs-in-viewの要素をすべて取得(監視）)
const inViewItems = document.querySelectorAll(".js-in-view");
inViewItems.forEach(function (inViewItem) {
  // 監視対象の.js-in-viewが表示領域に入ったかどうかを監視
  intersectionObserver.observe(inViewItem);
});
