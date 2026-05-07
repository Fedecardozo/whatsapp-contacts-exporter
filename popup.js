async function getContacts() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: async () => {
      const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open("model-storage");
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = reject;
      });

      const contacts = await new Promise((resolve, reject) => {
        const tx = db.transaction("contact", "readonly");
        const store = tx.objectStore("contact");
        const req = store.getAll();
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = reject;
      });

      return contacts
        .filter((c) => c.isAddressBookContact === 1)
        .map((c) => {
          const numero = c.phoneNumber
            ? c.phoneNumber.replace("@c.us", "")
            : c.id.replace("@s.whatsapp.net", "").replace("@lid", "");
          return {
            nombre: c.name || c.pushname || c.verifiedName || "Sin nombre",
            numero,
          };
        })
        .filter((c) => !c.numero.includes("@"));
    },
  });

  return results[0].result;
}

document.getElementById("exportCSV").addEventListener("click", async () => {
  const status = document.getElementById("status");
  status.textContent = "Obteniendo contactos...";
  const contacts = await getContacts();
  const csv = ["Nombre,Numero", ...contacts.map((c) => `${c.nombre},${c.numero}`)].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "contactos_whatsapp.csv";
  a.click();
  status.textContent = `✅ ${contacts.length} contactos exportados`;
});

document.getElementById("exportJSON").addEventListener("click", async () => {
  const status = document.getElementById("status");
  status.textContent = "Obteniendo contactos...";
  const contacts = await getContacts();
  const json = JSON.stringify(contacts, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "contactos_whatsapp.json";
  a.click();
  status.textContent = `✅ ${contacts.length} contactos exportados`;
});
