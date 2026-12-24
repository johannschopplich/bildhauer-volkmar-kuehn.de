<?php /** @var \Kirby\Cms\Block $block */ ?>
<blockquote>
  <p><?= $block->text()->permalinksToUrls() ?></p>
  <?php if ($block->citation()->isNotEmpty()): ?>
    <footer>
      <?= $block->citation()->permalinksToUrls() ?>
    </footer>
  <?php endif ?>
</blockquote>
