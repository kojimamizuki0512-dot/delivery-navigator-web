// スムーズスクロール機能
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// このファイルは、将来的により複雑な機能（フォーム送信、API通信、アニメーションなど）を実装するために利用できます。
// 現状はシンプルなスムーズスクロール機能のみを実装していますが、
// 例えば「今すぐ始める」ボタンクリック時のモーダル表示や、プラン選択時のアクションなどをここに追加していくことが可能です。
console.log("Delivery Navigator Webサイトのスクリプトが読み込まれました。");