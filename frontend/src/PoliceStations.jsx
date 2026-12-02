import { useState } from 'react'
import { Link } from 'react-router-dom'

const stationNames = [
  'Mirpur Police Station',
  'Pallabi Police Station',
  'Kafrul Police Station',
  'Cantonment Police Station',
  'Gulshan Police Station',
  'Banani Police Station',
  'Badda Police Station',
  'Rampura Police Station',
  'Motijheel Police Station',
  'Paltan Police Station',
  'Ramna Police Station',
  'Dhanmondi Police Station',
  'Mohammadpur Police Station',
  'Adabor Police Station',
  'Lalbagh Police Station',
  'Hazaribagh Police Station',
  'New Market Police Station',
  'Shahbagh Police Station',
  'Tejgaon Police Station',
  'Airport Police Station',
  'Uttara West Police Station',
  'Uttara East Police Station',
  'Turag Police Station',
  'Dakkhin Khan Police Station',
  'Khilkhet Police Station',
  'Jatrabari Police Station',
  'Demra Police Station',
  'Shyampur Police Station',
  'Kadamtali Police Station',
  'Wari Police Station',
  'Chawkbazar Police Station',
  'Kotwali Police Station',
  'Kamrangirchar Police Station',
  'Sutrapur Police Station',
  'Sabujbagh Police Station',
  'Khilgaon Police Station',
  'Shah Ali Police Station',
  'Darus Salam Police Station',
  'Vatara Police Station',
  'Bangshal Police Station',
  'Dhanmondi Model Police Station',
  'Panchlaish Police Station',
  'Kotwali Police Station, Chattogram',
  'Double Mooring Police Station',
  'Halishahar Police Station',
  'Bayezid Bostami Police Station',
  'Pahartali Police Station',
  'Chandgaon Police Station',
  'Bakalia Police Station',
  'Patenga Police Station',
  'Karnaphuli Police Station',
  'Khulshi Police Station',
  'Akbar Shah Police Station',
  'Bandar Police Station, Chattogram',
  'Raozan Police Station',
  'Hathazari Police Station',
  'Sitakunda Police Station',
  'Feni Model Police Station',
  'Sonagazi Police Station',
  'Cumilla Kotwali Police Station',
  'Chandina Police Station',
  'Daudkandi Police Station',
  'Brahmanbaria Sadar Police Station',
  'Narsingdi Model Police Station',
  'Narayanganj Sadar Police Station',
  'Fatullah Model Police Station',
  'Siddhirganj Police Station',
  'Sonargaon Police Station',
  'Gazipur Sadar Police Station',
  'Joydebpur Police Station',
  'Tongi East Police Station',
  'Tongi West Police Station',
  'Kaliakair Police Station',
  'Savar Model Police Station',
  'Ashulia Police Station',
  'Dhamrai Police Station',
  'Keraniganj Model Police Station',
  'Munshiganj Sadar Police Station',
  'Mymensingh Kotwali Police Station',
  'Jamalpur Sadar Police Station',
  'Sherpur Sadar Police Station',
  'Tangail Sadar Police Station',
  'Kishoreganj Model Police Station',
  'Sylhet Kotwali Police Station',
  'Jalalabad Police Station',
  'Airport Police Station, Sylhet',
  'Moulvibazar Sadar Police Station',
  'Habiganj Sadar Police Station',
  'Sunamganj Sadar Police Station',
  'Rajshahi Boalia Police Station',
  'Rajshahi Motihar Police Station',
  'Rajshahi Rajpara Police Station',
  'Chandgaon Police Station, Rajshahi',
  'Bogura Sadar Police Station',
  'Pabna Sadar Police Station',
  'Sirajganj Sadar Police Station',
  'Rangpur Kotwali Police Station',
  'Dinajpur Sadar Police Station',
  'Khulna Sadar Police Station',
  'Sonadanga Police Station',
  'Barishal Kotwali Police Station'
]

// Demo contact number prefixes
const phonePrefixes = [
  '019',
  '017',
  '015',
  '018',
  '014',
  '016'
]

// Generate 100 demo entries
const policeStations = stationNames.map((name, index) => {
  const prefix = phonePrefixes[index % phonePrefixes.length]
  const serialNumber = String(index + 1).padStart(8, '0')

  return {
    id: index + 1,
    name,
    contact: `${prefix}${serialNumber}`
  }
})

function PoliceStations() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredStations = policeStations.filter((station) =>
    station.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <div style={styles.header}>
          <h1 style={styles.heading}>Police Stations Directory</h1>

          <p style={styles.subtitle}>
            Find police station contact information across Bangladesh.
          </p>

          <p style={styles.demoNotice}>
            Demo directory — all contact numbers are fictional examples.
          </p>
        </div>

        <div style={styles.searchSection}>
          <input
            type="text"
            placeholder="Search police station..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            style={styles.searchInput}
          />

          <p style={styles.resultCount}>
            Showing {filteredStations.length} of 100 police stations
          </p>
        </div>

        <div style={styles.stationGrid}>
          {filteredStations.length > 0 ? (
            filteredStations.map((station) => (
              <div
                key={station.id}
                style={styles.stationCard}
              >
                <h3 style={styles.stationName}>
                  {station.name}
                </h3>

                <p style={styles.contact}>
                  Contact: {station.contact}
                </p>
              </div>
            ))
          ) : (
            <p style={styles.noResults}>
              No police station found.
            </p>
          )}
        </div>

        <div style={styles.backSection}>
          <Link to="/" style={styles.backLink}>
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '70vh',
    padding: '40px 20px',
    background: '#f4f6f9'
  },

  container: {
    maxWidth: '1100px',
    margin: '0 auto'
  },

  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },

  heading: {
    fontSize: '30px',
    color: '#172b4d',
    marginBottom: '10px'
  },

  subtitle: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '10px'
  },

  demoNotice: {
    fontSize: '12px',
    color: '#b45309'
  },

  searchSection: {
    maxWidth: '600px',
    margin: '0 auto 30px'
  },

  searchInput: {
    width: '100%',
    padding: '13px 15px',
    fontSize: '15px',
    border: '1px solid #ccc',
    borderRadius: '7px',
    boxSizing: 'border-box',
    outline: 'none'
  },

  resultCount: {
    fontSize: '13px',
    color: '#666',
    marginTop: '10px'
  },

  stationGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '15px'
  },

  stationCard: {
    background: '#fff',
    padding: '18px',
    borderRadius: '8px',
    border: '1px solid #e1e5eb',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
  },

  stationName: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#172b4d',
    margin: '0 0 9px 0'
  },

  contact: {
    fontSize: '12px',
    color: '#666',
    margin: 0
  },

  noResults: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    padding: '30px',
    color: '#777'
  },

  backSection: {
    textAlign: 'center',
    marginTop: '35px'
  },

  backLink: {
    display: 'inline-block',
    padding: '11px 22px',
    background: '#172b4d',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '6px',
    fontSize: '14px'
  }
}

export default PoliceStations