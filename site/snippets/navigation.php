<?php

/** @var \Kirby\Cms\App $kirby */
/** @var \Kirby\Cms\Site $site */
/** @var \Kirby\Cms\Page $page */

// Forced colors would paint the bars in the page color.
$barClass = 'absolute top-1/2 left-1/2 -ml-[15px] w-[30px] h-px bg-current -translate-y-1/2 [transition:translate_250ms_ease,rotate_250ms_ease] [forced-color-adjust:preserve-parent-color] group-aria-expanded:translate-y-0 motion-reduce:transition-none';

?>
<div class="px-lg py-xs md:sticky md:h-[100svh] md:top-0 md:left-0 md:grid md:grid-rows-[auto_1fr] md:p-0 md:overflow-hidden md:bg-[url(/assets/images/bg-grain-dark.png)] md:bg-size-$size" style="--size: 350px auto">
  <div class="flex justify-between items-center md:border-b md:border-white md:ml-3xl md:py-3xl md:pr-3xl lg:items-start">
    <a href="<?= $site->url() ?>" class="block font-heading leading-heading text-size-xl md:text-size-3xl" data-element="site-title"<?php e($page->isHomePage(), ' aria-current="page"') ?>>
      <?= $site->title()->escape() ?>
    </a>

    <burger-menu class="z-20 md:hidden">
      <button class="group relative w-8 h-8 cursor-pointer" type="button" data-element="navigation-trigger" aria-expanded="false" aria-label="Menü öffnen" aria-controls="navigation-panel">
        <span class="<?= $barClass ?> -mt-[8px] group-aria-expanded:mt-0 group-aria-expanded:rotate-225" aria-hidden="true"></span>
        <span class="<?= $barClass ?> group-aria-expanded:hidden" aria-hidden="true"></span>
        <span class="<?= $barClass ?> mt-[8px] group-aria-expanded:mt-0 group-aria-expanded:rotate-135" aria-hidden="true"></span>
      </button>
    </burger-menu>
  </div>

  <nav class="group max-md:absolute max-md:inset-0 max-md:z-10 max-md:overflow-y-auto max-md:overscroll-contain max-md:backdrop-blur-[10px] max-md:not-[.is-open]:invisible max-md:not-[.is-open]:opacity-0 max-md:[&.is-open]:motion-safe:[transition:opacity_200ms_ease]" id="navigation-panel" aria-label="Hauptnavigation" data-element="navigation-panel">
    <div
      class="w-min h-full grid grid-rows-[1fr_2fr] justify-center mx-auto md:w-unset md:flex md:flex-col md:justify-between md:mx-0"
      data-element="navigation-content">
      <div class="h-full flex items-end pt-[5vh] md:hidden">
        <div class="w-[75vw] mb-[-1px] children:h-full children:w-full">
          <?= asset('assets/images/logo-footer-mobile.svg')->read() ?>
        </div>
      </div>

      <div class="h-full bg-primary-50 md:[background-color:unset]">
        <ul class="w-[75vw] px-3xl py-5xl space-y-sm md:w-full md:py-3xl md:space-y-2" role="list">
          <?php foreach (($listedItems = $site->children()->listed()) as $item): ?>
            <?php $index = $item->indexOf($listedItems) + 1 ?>
            <li>
              <a
                href="<?= $item->url() ?>"
                class="
                  block w-full text-size-xl leading-tight
                  aria-[current=page]:text-$un-color-link aria-[current=page]:underline aria-[current=page]:decoration-size-$un-decoration-thickness aria-[current=page]:underline-offset-$un-decoration-offset
                  max-md:text-center max-md:opacity-0 max-md:translate-y-4
                  max-md:group-[.is-open]:opacity-100 max-md:group-[.is-open]:translate-y-0 max-md:group-[.is-open]:motion-safe:[transition:translate_500ms_cubic-bezier(0.68,-0.55,0.265,1.55)_calc(var(--delay)+100ms),opacity_500ms_ease_calc(var(--delay)+200ms)]
                  md:text-size-lg
                "
                <?php e($item->isOpen(), 'aria-current="page"') ?>
                style="--delay: <?= $index * 50 ?>ms">
                <?= $item->title()->escape() ?>
              </a>
            </li>
          <?php endforeach ?>
        </ul>
      </div>

      <div class="hidden md:block">
        <div class="lg:max-w-[65%] lg:mx-auto">
          <div class="w-full mb-[-1px] children:h-full children:w-full">
            <?= asset('assets/images/logo-footer.svg')->read() ?>
          </div>
          <div class="w-full h-[15svh] bg-gradient-to-t from-primary-700 to-primary-600"></div>
        </div>
      </div>
    </div>
  </nav>
</div>
