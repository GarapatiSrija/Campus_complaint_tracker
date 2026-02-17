import QRCode from "qrcode.react";

function AdminQR() {
  const url =
    "http://localhost:5173/?block=Block%201&floor=1st%20Floor";

  return (
    <div>
      <h2>QR Code – Block 1, 1st Floor</h2>
      <QRCode value={url} size={200} />
      <p>Scan this QR to lodge a complaint</p>
    </div>
  );
}

export default AdminQR;
