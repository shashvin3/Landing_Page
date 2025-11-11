export async function handler(event){
  const u = (event.queryStringParameters && event.queryStringParameters.university) || 'amity'
  const db = {
    amity: {
      courses: [
        { name: 'B.Tech CSE', fee_min: 180000, fee_max: 320000 },
        { name: 'MBA',       fee_min: 250000, fee_max: 450000 },
        { name: 'BCA',       fee_min: 120000, fee_max: 180000 },
      ]
    },
    manipal: {
      courses: [
        { name: 'B.Tech ECE', fee_min: 190000, fee_max: 330000 },
        { name: 'MCA',        fee_min: 150000, fee_max: 230000 },
        { name: 'BBA',        fee_min: 140000, fee_max: 210000 },
      ]
    }
  }
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(db[u] || db.amity)
  }
}