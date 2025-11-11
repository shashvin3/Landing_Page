export async function handler(){
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      universities: [
        { key: 'amity', name: 'Amity University' },
        { key: 'manipal', name: 'Manipal University' }
      ]
    })
  }
}