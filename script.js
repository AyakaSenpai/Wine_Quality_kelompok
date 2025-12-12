// API URL SUDAH BENAR — INI YANG DIPAKAI SEKARANG
// https://wine-api-production.up.railway.app
const API_URL = "https://wine-api-production.up.railway.app/predict";

document.getElementById("wineForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const resultDiv = document.getElementById("result");
    const btnText = document.querySelector(".btn-text");
    const btn = document.getElementById("submitBtn");

    // Efek Loading
    btnText.textContent = "Sedang Menganalisis...";
    btn.disabled = true;
    resultDiv.className = "result hidden";
    resultDiv.innerHTML = "";

    // Ambil Data dari Form
    const data = {
        fixed_acidity: parseFloat(document.getElementById("fixed_acidity").value),
        volatile_acidity: parseFloat(document.getElementById("volatile_acidity").value),
        citric_acid: parseFloat(document.getElementById("citric_acid").value),
        residual_sugar: parseFloat(document.getElementById("residual_sugar").value),
        chlorides: parseFloat(document.getElementById("chlorides").value),
        free_sulfur_dioxide: parseFloat(document.getElementById("free_sulfur_dioxide").value),
        total_sulfur_dioxide: parseFloat(document.getElementById("total_sulfur_dioxide").value),
        density: parseFloat(document.getElementById("density").value),
        pH: parseFloat(document.getElementById("pH").value),
        sulphates: parseFloat(document.getElementById("sulphates").value),
        alcohol: parseFloat(document.getElementById("alcohol").value)
    };

    try {
        console.log("Mengirim data:", data);

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        console.log("Hasil:", result);

        resultDiv.classList.remove("hidden");
        resultDiv.classList.add("show");

        if (response.ok) {
            resultDiv.innerHTML = `
                <h3>Hasil Prediksi</h3>
                <span class="quality-score">${result.predicted_quality}</span>
                <p>Skala Kualitas (1 - 10)</p>
            `;
            resultDiv.classList.add("success");
        } else {
            throw new Error(result.detail || "Gagal memproses data");
        }

    } catch (error) {
        resultDiv.classList.remove("hidden");
        resultDiv.classList.add("show");
        resultDiv.innerHTML = `<strong>Error:</strong> ${error.message}. <br><small>Coba lagi atau hubungi admin.</small>`;
        resultDiv.classList.add("error");
        console.error("Fetch Error:", error);
    } finally {
        btnText.textContent = "Cek Kualitas";
        btn.disabled = false;
    }
});