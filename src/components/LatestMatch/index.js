// Write your code here

import './index.css'

const LatestMatch = props => {
  const {latestMatchData} = props

  const {
    competingTeam,
    date,
    venue,
    result,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchData

  return (
    <div className="latest-match-page">
      <h1 className="main-heading">Latest Matches</h1>
      <div className="latest-match-card">
        <div className="details-container-1">
          <div className="details">
            <p className="competing-team">{competingTeam}</p>
            <p className="match-date">{date}</p>
            <p className="match-details">{venue}</p>
            <p className="match-details">{result}</p>
          </div>
          <img
            src={competingTeamLogo}
            className="competing-team-logo"
            alt={`latest match ${competingTeam}`}
          />
        </div>
        <hr className="hr-line" />
        <div className="details-container-2">
          <p className="details-label">First Innings</p>
          <p className="details-value">{firstInnings}</p>
          <p className="details-label">Second Innings</p>
          <p className="details-value">{secondInnings}</p>
          <p className="details-label">Man Of The Match</p>
          <p className="details-value">{manOfTheMatch}</p>
          <p className="details-label">Umpires</p>
          <p className="details-value">{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
