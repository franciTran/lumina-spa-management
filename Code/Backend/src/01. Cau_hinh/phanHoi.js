function traThanhCong(res, message, data = null, status = 200) {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
}

function traLoi(res, message, status = 400, data = null) {
  return res.status(status).json({
    success: false,
    message,
    data,
  });
}

module.exports = { traThanhCong, traLoi };
