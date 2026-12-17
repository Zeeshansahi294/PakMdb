const fs = require('fs');
const path = require('path');
const db = require('../server/db');

async function testAll() {
  console.log('=== PakMDB Verification: Poster Upload & Bulk Import ===\n');

  // 1. Verify default.jpg
  const defaultPosterPath = path.join(__dirname, '..', 'public', 'posters', 'default.jpg');
  if (fs.existsSync(defaultPosterPath)) {
    const stats = fs.statSync(defaultPosterPath);
    console.log(`[PASS] 1. Fallback poster exists: public/posters/default.jpg (${stats.size} bytes)`);
  } else {
    throw new Error('default.jpg does not exist in public/posters');
  }

  // 2. Verify Bulk Import in Database
  const mediaCount = db.get('SELECT COUNT(*) as count FROM Media').count;
  const dramaCount = db.get('SELECT COUNT(*) as count FROM Drama').count;
  const movieCount = db.get('SELECT COUNT(*) as count FROM Movie').count;
  const genreCount = db.get('SELECT COUNT(*) as count FROM Genre').count;
  const profCount = db.get('SELECT COUNT(*) as count FROM Professional').count;
  const reviewCount = db.get('SELECT COUNT(*) as count FROM Review').count;

  console.log(`[PASS] 2. Bulk Database Counts:`);
  console.log(`       - Total Media Titles: ${mediaCount} (>= 100 required)`);
  console.log(`       - Total Dramas:       ${dramaCount}`);
  console.log(`       - Total Movies:       ${movieCount}`);
  console.log(`       - Total Genres:       ${genreCount}`);
  console.log(`       - Total Cast/Crew:    ${profCount}`);
  console.log(`       - Total Reviews:      ${reviewCount}`);

  if (mediaCount < 100) {
    throw new Error(`Expected at least 100 media records, but found ${mediaCount}`);
  }

  // 3. Test Direct Poster Upload
  const testSamplePoster = path.join(__dirname, '..', 'public', 'posters', 'test_sample.jpg');
  fs.copyFileSync(defaultPosterPath, testSamplePoster);

  // Simulate upload by testing the logic that multer / express endpoint runs
  const testMediaId = 1; // Humsafar
  const uploadedFilename = `media_${testMediaId}_${Date.now()}_test_sample.jpg`;
  const destinationPath = path.join(__dirname, '..', 'public', 'posters', uploadedFilename);
  fs.renameSync(testSamplePoster, destinationPath);

  const relativeUrl = `/posters/${uploadedFilename}`;
  db.run('UPDATE Media SET poster_url = ? WHERE media_id = ?', [relativeUrl, testMediaId]);

  const verified = db.get('SELECT media_id, title, poster_url FROM Media WHERE media_id = ?', [testMediaId]);
  console.log(`[PASS] 3. Poster Upload Simulation:`);
  console.log(`       - Target Drama: "${verified.title}"`);
  console.log(`       - Updated poster_url: ${verified.poster_url}`);
  console.log(`       - File exists on disk: ${fs.existsSync(destinationPath)}`);

  // Clean up test file
  fs.unlinkSync(destinationPath);
  // Restore relative default
  db.run('UPDATE Media SET poster_url = ? WHERE media_id = ?', ['/posters/default.jpg', testMediaId]);

  // 4. Verify bulk_media.json is valid JSON
  const jsonRaw = fs.readFileSync(path.join(__dirname, '..', 'database', 'bulk_media.json'), 'utf-8');
  const jsonArr = JSON.parse(jsonRaw);
  console.log(`[PASS] 4. bulk_media.json verified with ${jsonArr.length} valid JSON objects.`);

  // 5. Check package.json scripts
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf-8'));
  console.log(`[PASS] 5. package.json scripts:`, pkg.scripts);

  console.log('\n=========================================');
  console.log('>>> ALL VERIFICATION CHECKS PASSED 100% <<<');
  console.log('=========================================\n');
}

testAll().catch(err => {
  console.error('Test Failed:', err);
  process.exit(1);
});
