const imageUpload = document.getElementById('imageUpload');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let model;

async function loadModel() {
    model = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
    console.log("✅ Model Loaded Successfully");
}

imageUpload.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = async () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const predictions = await model.detect(img);
        drawPredictions(predictions);
    };
});

function drawPredictions(predictions) {
    predictions.forEach(pred => {
        ctx.beginPath();
        ctx.rect(...pred.bbox);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#00ff00";
        ctx.fillStyle = "#00ff00";
        ctx.stroke();
        ctx.fillText(pred.class + " (" + Math.round(pred.score * 100) + "%)", pred.bbox[0], pred.bbox[1] > 10 ? pred.bbox[1] - 5 : 10);
    });
}

loadModel();
