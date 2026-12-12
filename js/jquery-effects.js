$(document).ready(function () {
    // 2
    const $cards = $(".news-card");
    const $pageTitle = $("#pageTitle");
    const $buttons = $(".read-more");

    console.log("Карток:", $cards.length);
    console.log("Заголовок:", $pageTitle);
    console.log("Кнопки:", $buttons);


    // 3
    console.log("Заголовок:", $pageTitle.text());

    $("#notInfoBlock").text("На цій сторінці публікуються новини книгарні, книжкові добірки та анонси майбутніх подій");

    $cards.on("click", function () {
        $cards.not(this).removeClass("selected");
        $(this).toggleClass("selected");
    });

    // 4
    $buttons.off(".news").on("click.news", function (event) {
        event.preventDefault();
        // $(this).closest(".news-card").toggleClass("selected");
    });

    $cards.off(".news").on("mouseenter.news", function () {
        $(this).addClass("is-hovered");
    }).on("mouseleave.news", function () {
        $(this).removeClass("is-hovered");
    });


    // 5
    // const $extraInfo = $("#extraInfo").hide();

    // $("#toggleInfo").on("click", function () {
    //     console.log('-------------')
    //     console.log('-------------')
    //     console.log('-------------')
    //     console.log('-------------')
    //     console.log($(this))
    //     const $button = $(this);
    //
    //     $extraInfo.toggle(300, function () {
    //         const isVisible = $extraInfo.is(":visible");
    //     console.log('-------------')
    //         console.log($(this))
    //
    //
    //         $button.text(isVisible ? "Сховати" : "Детальніше");
    //     });
    // });

    // 6
    const $extraInfo = $("#extraInfo").hide();

    $("#toggleInfo").on("click", function () {
        const $button = $(this);

        $extraInfo.stop(true, true).fadeToggle(300, function () {
            const isVisible = $extraInfo.is(":visible");
            $button.text(isVisible ? "Сховати" : "Детальніше");
        });

        $("#statusMessage").fadeIn(250).delay(1200).fadeOut(350);
    });
});
