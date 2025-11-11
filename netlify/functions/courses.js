export async function handler(event){
  const u = (event.queryStringParameters && event.queryStringParameters.university) || 'amity'
  const data = {
    amity: {
      university: 'Amity University',
      categories: [
        { name: 'UG', courses: [ { name: 'B.Tech CSE', duration: '4 Years' }, { name: 'BCA', duration: '3 Years' } ] },
        { name: 'PG', courses: [ { name: 'MBA', duration: '2 Years' } ] }
      ],
      courses: [ { name: 'B.Tech CSE', duration: '4 Years' }, { name: 'BCA', duration: '3 Years' }, { name: 'MBA', duration: '2 Years' } ]
    },
    manipal: {
      university: 'Manipal University',
      categories: [
        { name: 'UG', courses: [ { name: 'B.Tech ECE', duration: '4 Years' }, { name: 'BBA', duration: '3 Years' } ] },
        { name: 'PG', courses: [ { name: 'MCA', duration: '2 Years' } ] }
      ],
      courses: [ { name: 'B.Tech ECE', duration: '4 Years' }, { name: 'BBA', duration: '3 Years' }, { name: 'MCA', duration: '2 Years' } ]
    }
  }
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data[u] || data.amity)
  }
}