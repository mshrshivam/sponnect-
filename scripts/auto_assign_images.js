const fs = require('fs');
const path = require('path');
const axios = require('axios');
const cheerio = require('cheerio');

const destinationsFilePath = path.join(__dirname, '../src/data/destinationsData.json');
const publicDestinationsPath = path.join(__dirname, '../public/destinations');

async function searchImage(query) {
  const googleSearchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
  const response = await axios.get(googleSearchUrl);
  const $ = cheerio.load(response.data);
  const imageUrl = $('img').first().attr('src');
  return imageUrl;
}

async function downloadImage(url, destinationPath) {
  const response = await axios({
    url,
    method: 'GET',
    responseType: 'stream',
  });

  return new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(destinationPath);
    response.data.pipe(writer);
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

async function autoAssignImages() {
  const destinations = JSON.parse(fs.readFileSync(destinationsFilePath, 'utf-8'));

  for (const destination of destinations) {
    const query = `${destination.name} ${destination.location}`;
    console.log(`Searching image for: ${query}`);

    try {
      const imageUrl = await searchImage(query);
      const imageFileName = `${destination.id}.jpg`;
      const imageFilePath = path.join(publicDestinationsPath, imageFileName);

      console.log(`Downloading image: ${imageUrl}`);
      await downloadImage(imageUrl, imageFilePath);

      destination.image = `/destinations/${imageFileName}`;
    } catch (error) {
      console.error(`Failed to process ${destination.name}:`, error);
    }
  }

  fs.writeFileSync(destinationsFilePath, JSON.stringify(destinations, null, 2));
  console.log('Updated destinationsData.json with image paths.');
}

autoAssignImages();