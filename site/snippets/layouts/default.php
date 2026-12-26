<?php

/** @var \Kirby\Cms\App $kirby */
/** @var \Kirby\Cms\Site $site */
/** @var \Kirby\Cms\Page $page */
?>
<!DOCTYPE html>
<html class="md:overscroll-none" lang="de">

<head>

  <meta charset="utf-8">
  <script><?= asset('dist/inline/unlazy.inline-decoder.iife.js')->read() ?></script>
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title><?= $page->customTitle()->or($page->title() . ' – ' . $site->title()) ?></title>

  <?php $meta = $page->meta() ?>
  <?= $meta->robots() ?>
  <?= $meta->jsonld() ?>
  <?= $meta->social() ?>

  <meta name="theme-color" content="#625240">
  <link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">

  <?= vite()->css('styles/main.css') ?>
  <?= vite()->js('main.ts') ?>

  <?= css('assets/fonts/Silverknife.css') ?>

</head>

<body class="min-h-[100svh] grid grid-rows-[auto_1fr] children:min-w-0 md:grid-rows-none md:grid-cols-[1fr_2fr]" data-template="<?= $page->intendedTemplate()->name() ?>">

  <aside
    id="sidebar"
    class="
      bg-theme-background
      max-md:[--un-color-primary-accent:var(--un-color-accent-700)]
      md:[--un-color-background:var(--un-color-primary-700)] md:[--un-color-text:white] md:[--un-color-primary-accent:var(--un-color-primary-200)] md:[--un-color-link:var(--un-color-text)]
    "
  >
    <a href="#main" class="absolute top-4 left-4 z-40 px-3 py-2 text-white bg-primary-500 hover:bg-primary-700 not-focus:sr-only">Zum Inhalt springen</a>
    <?php snippet('navigation') ?>
  </aside>

  <main id="main" class="relative" tabindex="-1">
    <div>
      <?= $slot ?>
    </div>

    <?php snippet('footer') ?>
  </main>

</body>

</html>
