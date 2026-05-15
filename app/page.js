export default function Home() {
  return (
    <main style={{padding:'40px',fontFamily:'Arial'}}>
      <h1>ART Tool – Ankieta</h1>
      <p>Prosta działająca wersja testowa.</p>

      <form style={{display:'flex',flexDirection:'column',gap:'20px',maxWidth:'500px'}}>
        <div>
          <label>Imię i nazwisko</label><br/>
          <input type="text" style={{width:'100%',padding:'10px'}} />
        </div>

        <div>
          <label>Czy praca jest powtarzalna?</label><br/>
          <select style={{width:'100%',padding:'10px'}}>
            <option>Tak</option>
            <option>Nie</option>
          </select>
        </div>

        <button type="submit" style={{padding:'12px'}}>
          Wyślij
        </button>
      </form>
    </main>
  )
}
