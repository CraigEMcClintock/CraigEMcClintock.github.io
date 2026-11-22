// OVC card deep links. EDIT HERE if the AppSheet table or view name is different.
// Used by /c/?F013 and by short links like /C/F013 (handled by /404.html).
window.OVC_LINK = {
  appBase: "https://www.appsheet.com/start/bdf8a265-5e00-4e6e-b610-3ef5f699b9c5",
  appName: "OVCCards-355638863",
  table: "Inventory",            // AppSheet table name (the sheet tab is "Inventory")
  view: "Inventory_Detail",      // AppSheet detail view for that table
  build(id) {
    // Documented AppSheet browser deep link: <base>#appName=..&table=..&row=..&view=..
    return `${this.appBase}#appName=${encodeURIComponent(this.appName)}&table=${encodeURIComponent(this.table)}` +
           `&row=${encodeURIComponent(id)}&view=${encodeURIComponent(this.view)}`;
  },
};
// Card ids look like F013 or F006B.
window.OVC_ID = (s) => { const m = String(s || "").match(/[A-Za-z]\d{2,4}[A-Za-z]?/); return m ? m[0].toUpperCase() : ""; };
window.OVC_GO = (id) => {
  const box = document.getElementById("msg");
  if (!id) { if (box) box.textContent = "No card id in this link."; return; }
  const url = window.OVC_LINK.build(id);
  if (box) { box.innerHTML = ""; const a = document.createElement("a"); a.href = url; a.textContent = `Open ${id} in OVC Cards`; box.append("Opening card... ", a); }
  location.replace(url);
};
