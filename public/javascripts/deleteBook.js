async function deleteBook(id) {
  try {
    const response = await fetch('/books', {
      method: 'delete',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({ id }),
    })
    if (response.ok) {
      window.location.reload()
    }
  } catch (error) {
    console.log(error)
  }
}