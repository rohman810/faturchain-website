const FTR_PRICE = 200;
const MAX_PURCHASE = 100000;

function calculateFTR() {
    const amount = Number(document.getElementById("idrAmount").value);
    const result = document.getElementById("ftrResult");

    if (!Number.isFinite(amount) || amount <= 0) {
        result.textContent = "Masukkan nominal pembelian yang valid.";
        return;
    }

    const ftr = amount / FTR_PRICE;

    if (ftr > MAX_PURCHASE) {
        result.textContent = "Maksimal rencana pembelian adalah 100.000 FTR.";
        return;
    }

    result.textContent =
        "Estimasi: " + ftr.toLocaleString("id-ID") + " FTR";
}
