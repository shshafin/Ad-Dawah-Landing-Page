const SHEET_URL = "https://script.google.com/macros/s/AKfycbxsJ8-tqSTd4RCI2Fp3WSU8SvEHLRixZonvVUjGVdpq9YNLUXJ8OS53YzXGhjs2_zy2dg/exec";

export const savePartialOrder = async (data) => {
  try {
    await fetch(SHEET_URL, {
      method: "POST",
      body: JSON.stringify({ ...data, status: "partial" }),
    });
  } catch (err) {
    console.error("Partial save failed", err);
  }
};

export const saveConfirmedOrder = async (data) => {
  try {
    const res = await fetch(SHEET_URL, {
      method: "POST",
      body: JSON.stringify({ ...data, status: "confirmed" }),
    });
    return res;
  } catch (err) {
    console.error("Order save failed", err);
    throw err;
  }
};
