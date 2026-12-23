  </main>
</div>

<script src="js/student.js"></script>
<?php foreach ($scripts ?? [] as $script): ?>
  <script src="<?= e($script) ?>"></script>
<?php endforeach; ?>
</body>
</html>
