export function notFoundHandler(_request, response) {
  response.status(404).json({ success: false, message: 'Ruta no encontrada' })
}

export function errorHandler(error, _request, response, _next) {
  response.status(400).json({ success: false, message: error.message || 'Error inesperado' })
}