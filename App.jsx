
import React, { useEffect, useMemo, useState } from "react";
const MA_TAX_RATES = [
  {
    "town": "Abington",
    "rate": 13.06
  },
  {
    "town": "Acton",
    "rate": 17.15
  },
  {
    "town": "Acushnet",
    "rate": 10.79
  },
  {
    "town": "Adams",
    "rate": 17.01
  },
  {
    "town": "Agawam",
    "rate": 14.64
  },
  {
    "town": "Alford",
    "rate": 4.95
  },
  {
    "town": "Amesbury",
    "rate": 15.3
  },
  {
    "town": "Amherst",
    "rate": 17.95
  },
  {
    "town": "Andover",
    "rate": 12.49
  },
  {
    "town": "Aquinnah",
    "rate": 6.76
  },
  {
    "town": "Arlington",
    "rate": 10.77
  },
  {
    "town": "Ashburnham",
    "rate": 14.87
  },
  {
    "town": "Ashby",
    "rate": 15.23
  },
  {
    "town": "Ashfield",
    "rate": 13.46
  },
  {
    "town": "Ashland",
    "rate": 12.77
  },
  {
    "town": "Athol",
    "rate": 12.71
  },
  {
    "town": "Attleboro",
    "rate": 12.55
  },
  {
    "town": "Auburn",
    "rate": 14.29
  },
  {
    "town": "Avon",
    "rate": 13.34
  },
  {
    "town": "Ayer",
    "rate": 11.96
  },
  {
    "town": "Barnstable",
    "rate": 6.94
  },
  {
    "town": "Barre",
    "rate": 13.59
  },
  {
    "town": "Becket",
    "rate": 8.76
  },
  {
    "town": "Bedford",
    "rate": 12.04
  },
  {
    "town": "Belchertown",
    "rate": 14.51
  },
  {
    "town": "Bellingham",
    "rate": 12.56
  },
  {
    "town": "Belmont",
    "rate": 11.39
  },
  {
    "town": "Berkley",
    "rate": 12.01
  },
  {
    "town": "Berlin",
    "rate": 14.19
  },
  {
    "town": "Bernardston",
    "rate": 14.27
  },
  {
    "town": "Beverly",
    "rate": 10.99
  },
  {
    "town": "Billerica",
    "rate": 11.37
  },
  {
    "town": "Blackstone",
    "rate": 15.1
  },
  {
    "town": "Blandford",
    "rate": 11.71
  },
  {
    "town": "Bolton",
    "rate": 16.62
  },
  {
    "town": "Boston",
    "rate": 11.58
  },
  {
    "town": "Bourne",
    "rate": 7.81
  },
  {
    "town": "Boxborough",
    "rate": 15.14
  },
  {
    "town": "Boxford",
    "rate": 13.45
  },
  {
    "town": "Boylston",
    "rate": 13.83
  },
  {
    "town": "Braintree",
    "rate": 9.98
  },
  {
    "town": "Brewster",
    "rate": 6.88
  },
  {
    "town": "Bridgewater",
    "rate": 11.83
  },
  {
    "town": "Brimfield",
    "rate": 14.14
  },
  {
    "town": "Brockton",
    "rate": 12.11
  },
  {
    "town": "Brookfield",
    "rate": 15.48
  },
  {
    "town": "Brookline",
    "rate": 9.87
  },
  {
    "town": "Buckland",
    "rate": 16.94
  },
  {
    "town": "Burlington",
    "rate": 8.66
  },
  {
    "town": "Cambridge",
    "rate": 6.35
  },
  {
    "town": "Canton",
    "rate": 9.89
  },
  {
    "town": "Carlisle",
    "rate": 13.18
  },
  {
    "town": "Carver",
    "rate": 13.87
  },
  {
    "town": "Charlemont",
    "rate": 18.3
  },
  {
    "town": "Charlton",
    "rate": 11.13
  },
  {
    "town": "Chatham",
    "rate": 3.47
  },
  {
    "town": "Chelmsford",
    "rate": 13.9
  },
  {
    "town": "Chelsea",
    "rate": 11.51
  },
  {
    "town": "Cheshire",
    "rate": 11.13
  },
  {
    "town": "Chester",
    "rate": 18.06
  },
  {
    "town": "Chesterfield",
    "rate": 15.52
  },
  {
    "town": "Chicopee",
    "rate": 15.16
  },
  {
    "town": "Chilmark",
    "rate": 2.25
  },
  {
    "town": "Clarksburg",
    "rate": 13.58
  },
  {
    "town": "Clinton",
    "rate": 13.3
  },
  {
    "town": "Cohasset",
    "rate": 11.58
  },
  {
    "town": "Colrain",
    "rate": 18.26
  },
  {
    "town": "Concord",
    "rate": 13.26
  },
  {
    "town": "Conway",
    "rate": 14.44
  },
  {
    "town": "Cummington",
    "rate": 12.76
  },
  {
    "town": "Dalton",
    "rate": 16.47
  },
  {
    "town": "Danvers",
    "rate": 10.99
  },
  {
    "town": "Dartmouth",
    "rate": 8.26
  },
  {
    "town": "Dedham",
    "rate": 12.62
  },
  {
    "town": "Deerfield",
    "rate": 13.25
  },
  {
    "town": "Dennis",
    "rate": 4.33
  },
  {
    "town": "Devens",
    "rate": 12.55
  },
  {
    "town": "Dighton",
    "rate": 12.56
  },
  {
    "town": "Douglas",
    "rate": 13.17
  },
  {
    "town": "Dover",
    "rate": 11.27
  },
  {
    "town": "Dracut",
    "rate": 10.12
  },
  {
    "town": "Dudley",
    "rate": 10.57
  },
  {
    "town": "Dunstable",
    "rate": 13.75
  },
  {
    "town": "Duxbury",
    "rate": 10.14
  },
  {
    "town": "East Bridgewater",
    "rate": 13.67
  },
  {
    "town": "East Brookfield",
    "rate": 12.84
  },
  {
    "town": "East Longmeadow",
    "rate": 18.48
  },
  {
    "town": "Eastham",
    "rate": 7.71
  },
  {
    "town": "Easthampton",
    "rate": 13.67
  },
  {
    "town": "Easton",
    "rate": 12.48
  },
  {
    "town": "Edgartown",
    "rate": 2.65
  },
  {
    "town": "Egremont",
    "rate": 6.26
  },
  {
    "town": "Erving",
    "rate": 9.31
  },
  {
    "town": "Essex",
    "rate": 12.99
  },
  {
    "town": "Everett",
    "rate": 11.39
  },
  {
    "town": "Fairhaven",
    "rate": 9.32
  },
  {
    "town": "Fall River",
    "rate": 11.45
  },
  {
    "town": "Falmouth",
    "rate": 5.87
  },
  {
    "town": "Fitchburg",
    "rate": 13.51
  },
  {
    "town": "Florida",
    "rate": 7.77
  },
  {
    "town": "Foxborough",
    "rate": 13.22
  },
  {
    "town": "Framingham",
    "rate": 11.94
  },
  {
    "town": "Franklin",
    "rate": 11.62
  },
  {
    "town": "Freetown",
    "rate": 9.91
  },
  {
    "town": "Gardner",
    "rate": 14.36
  },
  {
    "town": "Georgetown",
    "rate": 11.06
  },
  {
    "town": "Gill",
    "rate": 14.66
  },
  {
    "town": "Gloucester",
    "rate": 9.72
  },
  {
    "town": "Goshen",
    "rate": 13.99
  },
  {
    "town": "Gosnold",
    "rate": 3.17
  },
  {
    "town": "Grafton",
    "rate": 13.94
  },
  {
    "town": "Granby",
    "rate": 15.37
  },
  {
    "town": "Granville",
    "rate": 13.64
  },
  {
    "town": "Great Barrington",
    "rate": 13.79
  },
  {
    "town": "Greenfield",
    "rate": 19.56
  },
  {
    "town": "Groton",
    "rate": 15.25
  },
  {
    "town": "Groveland",
    "rate": 12.69
  },
  {
    "town": "Hadley",
    "rate": 11.63
  },
  {
    "town": "Halifax",
    "rate": 14.27
  },
  {
    "town": "Hamilton",
    "rate": 15.65
  },
  {
    "town": "Hampden",
    "rate": 15.09
  },
  {
    "town": "Hancock",
    "rate": 2.69
  },
  {
    "town": "Hanover",
    "rate": 12.35
  },
  {
    "town": "Hanson",
    "rate": 13.38
  },
  {
    "town": "Hardwick",
    "rate": 13.15
  },
  {
    "town": "Harvard",
    "rate": 15.65
  },
  {
    "town": "Harwich",
    "rate": 5.91
  },
  {
    "town": "Hatfield",
    "rate": 13.84
  },
  {
    "town": "Haverhill",
    "rate": 10.71
  },
  {
    "town": "Hawley",
    "rate": 16.35
  },
  {
    "town": "Heath",
    "rate": 18.81
  },
  {
    "town": "Hingham",
    "rate": 10.69
  },
  {
    "town": "Hinsdale",
    "rate": 11.15
  },
  {
    "town": "Holbrook",
    "rate": 13.18
  },
  {
    "town": "Holden",
    "rate": 13.86
  },
  {
    "town": "Holland",
    "rate": 12.98
  },
  {
    "town": "Holliston",
    "rate": 14.65
  },
  {
    "town": "Holyoke",
    "rate": 17.46
  },
  {
    "town": "Hopedale",
    "rate": 16.61
  },
  {
    "town": "Hopkinton",
    "rate": 14.18
  },
  {
    "town": "Hubbardston",
    "rate": 11.68
  },
  {
    "town": "Hudson",
    "rate": 13.88
  },
  {
    "town": "Hull",
    "rate": 11.2
  },
  {
    "town": "Huntington",
    "rate": 15.4
  },
  {
    "town": "Ipswich",
    "rate": 11.15
  },
  {
    "town": "Kingston",
    "rate": 12.97
  },
  {
    "town": "Lakeville",
    "rate": 10.35
  },
  {
    "town": "Lancaster",
    "rate": 16.16
  },
  {
    "town": "Lanesborough",
    "rate": 16.73
  },
  {
    "town": "Lawrence",
    "rate": 8.8
  },
  {
    "town": "Lee",
    "rate": 11.25
  },
  {
    "town": "Leicester",
    "rate": 11.77
  },
  {
    "town": "Lenox",
    "rate": 9.05
  },
  {
    "town": "Leominster",
    "rate": 14.03
  },
  {
    "town": "Leverett",
    "rate": 15.18
  },
  {
    "town": "Lexington",
    "rate": 12.23
  },
  {
    "town": "Leyden",
    "rate": 15.28
  },
  {
    "town": "Lincoln",
    "rate": 12.81
  },
  {
    "town": "Littleton",
    "rate": 14.86
  },
  {
    "town": "Longmeadow",
    "rate": 21.12
  },
  {
    "town": "Lowell",
    "rate": 11.48
  },
  {
    "town": "Ludlow",
    "rate": 17.35
  },
  {
    "town": "Lunenburg",
    "rate": 14.36
  },
  {
    "town": "Lynn",
    "rate": 10.36
  },
  {
    "town": "Lynnfield",
    "rate": 10.56
  },
  {
    "town": "Malden",
    "rate": 11.32
  },
  {
    "town": "Manchester By The Sea",
    "rate": 9.15
  },
  {
    "town": "Mansfield",
    "rate": 13.17
  },
  {
    "town": "Marblehead",
    "rate": 9.05
  },
  {
    "town": "Marion",
    "rate": 9.32
  },
  {
    "town": "Marlborough",
    "rate": 9.86
  },
  {
    "town": "Marshfield",
    "rate": 9.9
  },
  {
    "town": "Mashpee",
    "rate": null
  },
  {
    "town": "Mattapoisett",
    "rate": 10.76
  },
  {
    "town": "Maynard",
    "rate": 17.83
  },
  {
    "town": "Medfield",
    "rate": 13.8
  },
  {
    "town": "Medford",
    "rate": 8.8
  },
  {
    "town": "Medway",
    "rate": 14.25
  },
  {
    "town": "Melrose",
    "rate": 9.9
  },
  {
    "town": "Mendon",
    "rate": 13.39
  },
  {
    "town": "Merrimac",
    "rate": 13.25
  },
  {
    "town": "Methuen",
    "rate": 10.58
  },
  {
    "town": "Middleborough",
    "rate": 13.41
  },
  {
    "town": "Middlefield",
    "rate": 18.24
  },
  {
    "town": "Middleton",
    "rate": 11.89
  },
  {
    "town": "Milford",
    "rate": 12.8
  },
  {
    "town": "Millbury",
    "rate": 13.39
  },
  {
    "town": "Millis",
    "rate": 16.4
  },
  {
    "town": "Millville",
    "rate": 13.19
  },
  {
    "town": "Milton",
    "rate": 11.09
  },
  {
    "town": "Monroe",
    "rate": 8.99
  },
  {
    "town": "Monson",
    "rate": 14.87
  },
  {
    "town": "Montague",
    "rate": 15.21
  },
  {
    "town": "Monterey",
    "rate": 6.44
  },
  {
    "town": "Montgomery",
    "rate": 11.34
  },
  {
    "town": "Mount Washington",
    "rate": 6.08
  },
  {
    "town": "Nahant",
    "rate": 9.15
  },
  {
    "town": "Nantucket",
    "rate": 3.28
  },
  {
    "town": "Natick",
    "rate": 11.96
  },
  {
    "town": "Needham",
    "rate": 10.6
  },
  {
    "town": "New Ashford",
    "rate": 5.66
  },
  {
    "town": "New Bedford",
    "rate": 11.31
  },
  {
    "town": "New Braintree",
    "rate": 14.86
  },
  {
    "town": "New Marlborough",
    "rate": 6.94
  },
  {
    "town": "New Salem",
    "rate": 13.58
  },
  {
    "town": "Newbury",
    "rate": 7.45
  },
  {
    "town": "Newburyport",
    "rate": 9.58
  },
  {
    "town": "Newton",
    "rate": 9.8
  },
  {
    "town": "Norfolk",
    "rate": 15.97
  },
  {
    "town": "North Adams",
    "rate": 16.71
  },
  {
    "town": "North Andover",
    "rate": 11.26
  },
  {
    "town": "North Attleborough",
    "rate": 11.79
  },
  {
    "town": "North Brookfield",
    "rate": 14.17
  },
  {
    "town": "North Reading",
    "rate": 13.06
  },
  {
    "town": "Northampton",
    "rate": 13.93
  },
  {
    "town": "Northborough",
    "rate": 14.25
  },
  {
    "town": "Northbridge",
    "rate": 11.79
  },
  {
    "town": "Northfield",
    "rate": 13.84
  },
  {
    "town": "Norton",
    "rate": 12.97
  },
  {
    "town": "Norwell",
    "rate": 13.07
  },
  {
    "town": "Norwood",
    "rate": 10.52
  },
  {
    "town": "Oak Bluffs",
    "rate": 5.05
  },
  {
    "town": "Oakham",
    "rate": 11.55
  },
  {
    "town": "Orange",
    "rate": 16.45
  },
  {
    "town": "Orleans",
    "rate": 6.24
  },
  {
    "town": "Otis",
    "rate": 6.46
  },
  {
    "town": "Oxford",
    "rate": 12.67
  },
  {
    "town": "Palmer",
    "rate": 16.48
  },
  {
    "town": "Paxton",
    "rate": 14.74
  },
  {
    "town": "Peabody",
    "rate": 9.26
  },
  {
    "town": "Pelham",
    "rate": 16.97
  },
  {
    "town": "Pembroke",
    "rate": 12.02
  },
  {
    "town": "Pepperell",
    "rate": 14.63
  },
  {
    "town": "Peru",
    "rate": 15.95
  },
  {
    "town": "Petersham",
    "rate": 14.49
  },
  {
    "town": "Phillipston",
    "rate": 11.27
  },
  {
    "town": "Pittsfield",
    "rate": 17.94
  },
  {
    "town": "Plainfield",
    "rate": 18.48
  },
  {
    "town": "Plainville",
    "rate": 11.56
  },
  {
    "town": "Plymouth",
    "rate": 12.69
  },
  {
    "town": "Plympton",
    "rate": 15.89
  },
  {
    "town": "Princeton",
    "rate": 14.53
  },
  {
    "town": "Provincetown",
    "rate": 5.6
  },
  {
    "town": "Quincy",
    "rate": 11.53
  },
  {
    "town": "Randolph",
    "rate": 11.61
  },
  {
    "town": "Raynham",
    "rate": 12.1
  },
  {
    "town": "Reading",
    "rate": 11.39
  },
  {
    "town": "Rehoboth",
    "rate": 11.15
  },
  {
    "town": "Revere",
    "rate": 9.07
  },
  {
    "town": "Richmond",
    "rate": 9.88
  },
  {
    "town": "Rochester",
    "rate": 10.82
  },
  {
    "town": "Rockland",
    "rate": 13.67
  },
  {
    "town": "Rockport",
    "rate": 8.76
  },
  {
    "town": "Rowe",
    "rate": 5.14
  },
  {
    "town": "Rowley",
    "rate": 11.77
  },
  {
    "town": "Royalston",
    "rate": 9.62
  },
  {
    "town": "Russell",
    "rate": 18.3
  },
  {
    "town": "Rutland",
    "rate": 14.24
  },
  {
    "town": "Salem",
    "rate": 11.34
  },
  {
    "town": "Salisbury",
    "rate": 10.08
  },
  {
    "town": "Sandisfield",
    "rate": 9.02
  },
  {
    "town": "Sandwich",
    "rate": 10.57
  },
  {
    "town": "Saugus",
    "rate": 10.68
  },
  {
    "town": "Savoy",
    "rate": 16.62
  },
  {
    "town": "Scituate",
    "rate": 9.99
  },
  {
    "town": "Seekonk",
    "rate": 12.35
  },
  {
    "town": "Sharon",
    "rate": 17.48
  },
  {
    "town": "Sheffield",
    "rate": 12.11
  },
  {
    "town": "Shelburne",
    "rate": 12.84
  },
  {
    "town": "Sherborn",
    "rate": 16.58
  },
  {
    "town": "Shirley",
    "rate": 12.97
  },
  {
    "town": "Shrewsbury",
    "rate": 12.04
  },
  {
    "town": "Shutesbury",
    "rate": 15.83
  },
  {
    "town": "Somerset",
    "rate": 13.3
  },
  {
    "town": "Somerville",
    "rate": 10.91
  },
  {
    "town": "South Hadley",
    "rate": 13.98
  },
  {
    "town": "Southampton",
    "rate": 14.17
  },
  {
    "town": "Southborough",
    "rate": 13.81
  },
  {
    "town": "Southbridge",
    "rate": 14.66
  },
  {
    "town": "Southwick",
    "rate": 15.57
  },
  {
    "town": "Spencer",
    "rate": 11.74
  },
  {
    "town": "Springfield",
    "rate": 15.68
  },
  {
    "town": "Sterling",
    "rate": 12.88
  },
  {
    "town": "Stockbridge",
    "rate": 7.09
  },
  {
    "town": "Stoneham",
    "rate": 10.23
  },
  {
    "town": "Stoughton",
    "rate": 12.38
  },
  {
    "town": "Stow",
    "rate": 17.42
  },
  {
    "town": "Sturbridge",
    "rate": 15.93
  },
  {
    "town": "Sudbury",
    "rate": 14.64
  },
  {
    "town": "Sunderland",
    "rate": 13.02
  },
  {
    "town": "Sutton",
    "rate": 12.02
  },
  {
    "town": "Swampscott",
    "rate": 11.47
  },
  {
    "town": "Swansea",
    "rate": 10.98
  },
  {
    "town": "Taunton",
    "rate": 10.94
  },
  {
    "town": "Templeton",
    "rate": 12.12
  },
  {
    "town": "Tewksbury",
    "rate": 13.22
  },
  {
    "town": "Tisbury",
    "rate": 7.57
  },
  {
    "town": "Tolland",
    "rate": 7.47
  },
  {
    "town": "Topsfield",
    "rate": 14.99
  },
  {
    "town": "Townsend",
    "rate": 14.52
  },
  {
    "town": "Truro",
    "rate": 6.18
  },
  {
    "town": "Tyngsborough",
    "rate": 12.34
  },
  {
    "town": "Tyringham",
    "rate": 6.12
  },
  {
    "town": "Upton",
    "rate": 13.15
  },
  {
    "town": "Uxbridge",
    "rate": 13.11
  },
  {
    "town": "Wakefield",
    "rate": 11.35
  },
  {
    "town": "Wales",
    "rate": 14.42
  },
  {
    "town": "Walpole",
    "rate": 12.83
  },
  {
    "town": "Waltham",
    "rate": 9.82
  },
  {
    "town": "Ware",
    "rate": 15.06
  },
  {
    "town": "Wareham",
    "rate": 8.55
  },
  {
    "town": "Warren",
    "rate": 14.81
  },
  {
    "town": "Warwick",
    "rate": 17.78
  },
  {
    "town": "Washington",
    "rate": 14.16
  },
  {
    "town": "Watertown",
    "rate": 11.68
  },
  {
    "town": "Wayland",
    "rate": 15.63
  },
  {
    "town": "Webster",
    "rate": 11.88
  },
  {
    "town": "Wellesley",
    "rate": 10.28
  },
  {
    "town": "Wellfleet",
    "rate": 7.11
  },
  {
    "town": "Wendell",
    "rate": 20.95
  },
  {
    "town": "Wenham",
    "rate": 15.54
  },
  {
    "town": "West Boylston",
    "rate": 13.87
  },
  {
    "town": "West Bridgewater",
    "rate": 13.67
  },
  {
    "town": "West Brookfield",
    "rate": 10.78
  },
  {
    "town": "West Newbury",
    "rate": 10.8
  },
  {
    "town": "West Springfield",
    "rate": 14.87
  },
  {
    "town": "West Stockbridge",
    "rate": 9.62
  },
  {
    "town": "West Tisbury",
    "rate": 4.53
  },
  {
    "town": "Westborough",
    "rate": 16.29
  },
  {
    "town": "Westfield",
    "rate": 15.18
  },
  {
    "town": "Westford",
    "rate": 13.47
  },
  {
    "town": "Westhampton",
    "rate": 20.79
  },
  {
    "town": "Westminster",
    "rate": 12.3
  },
  {
    "town": "Weston",
    "rate": 11.1
  },
  {
    "town": "Westport",
    "rate": 7.45
  },
  {
    "town": "Westwood",
    "rate": 12.8
  },
  {
    "town": "Weymouth",
    "rate": 10.1
  },
  {
    "town": "Whately",
    "rate": 13.34
  },
  {
    "town": "Whitman",
    "rate": 13.12
  },
  {
    "town": "Wilbraham",
    "rate": 17.88
  },
  {
    "town": "Williamsburg",
    "rate": 18.97
  },
  {
    "town": "Williamstown",
    "rate": 13.8
  },
  {
    "town": "Wilmington",
    "rate": 11.45
  },
  {
    "town": "Winchendon",
    "rate": 11.75
  },
  {
    "town": "Winchester",
    "rate": 11.09
  },
  {
    "town": "Windsor",
    "rate": 11.34
  },
  {
    "town": "Winthrop",
    "rate": 10.32
  },
  {
    "town": "Woburn",
    "rate": 8.54
  },
  {
    "town": "Worcester",
    "rate": 13.19
  },
  {
    "town": "Worthington",
    "rate": 13.79
  },
  {
    "town": "Wrentham",
    "rate": 11.59
  },
  {
    "town": "Yarmouth",
    "rate": 7.08
  }
];
import { Calculator, Home, DollarSign, MapPin, Wallet, Scale, Building2, KeyRound, Search } from "lucide-react";

const tools = [
  { id: "property", label: "Property tax", icon: Building2 },
  { id: "mortgage", label: "Mortgage", icon: Home },
  { id: "affordability", label: "Affordability", icon: Wallet },
  { id: "closing", label: "Closing costs", icon: KeyRound },
  { id: "salary", label: "Salary", icon: DollarSign },
  { id: "rentbuy", label: "Rent vs buy", icon: Scale }
];

function money(n, digits = 0) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: digits }).format(Number.isFinite(n) ? n : 0);
}
function num(value) { return Number(String(value).replace(/[^0-9.]/g, "")) || 0; }
function mortgagePayment(principal, annualRate, years) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (!principal || !n) return 0;
  if (!r) return principal / n;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}
function Field({ label, value, setValue, prefix = "$", suffix = "" }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="inputWrap">
        {prefix && <b className="prefix">{prefix}</b>}
        <input value={value} onChange={(e) => setValue(e.target.value)} inputMode="decimal" style={{ paddingLeft: prefix ? 36 : 16, paddingRight: suffix ? 54 : 16 }} />
        {suffix && <b className="suffix">{suffix}</b>}
      </div>
    </label>
  );
}
function Results({ title, rows, note }) {
  return (
    <div>
      <h2>{title}</h2>
      <div className="resultRows">{rows.map(([label, value]) => <div className="resultRow" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <p className="note">{note}</p>
    </div>
  );
}
function InfoCard({ title, text }) { return <div className="card infoCard"><h3>{title}</h3><p>{text}</p></div>; }

export default function App() {
  const [active, setActive] = useState("property");
  const [town, setTown] = useState("Boston");
  const [search, setSearch] = useState("");
  const [homePrice, setHomePrice] = useState("750000");
  const [downPayment, setDownPayment] = useState("150000");
  const [rate, setRate] = useState("6.75");
  const [years, setYears] = useState("30");
  const [insurance, setInsurance] = useState("1800");
  const [hoa, setHoa] = useState("0");
  const [income, setIncome] = useState("150000");
  const [monthlyDebt, setMonthlyDebt] = useState("500");
  const [rent, setRent] = useState("3200");
  const [rentIncrease, setRentIncrease] = useState("3");
  const [appreciation, setAppreciation] = useState("3");
  const [holdingYears, setHoldingYears] = useState("7");
  const [liveRate, setLiveRate] = useState(null);

  useEffect(() => {
    fetch("/api/mortgage-rate")
      .then(r => r.json())
      .then(data => {
        if (data?.rate) {
          setLiveRate(data);
          setRate(String(data.rate));
        }
      })
      .catch(() => {});
  }, []);

  const filteredTowns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? MA_TAX_RATES.filter(x => x.town.toLowerCase().includes(q)) : MA_TAX_RATES;
  }, [search]);

  const townData = MA_TAX_RATES.find((x) => x.town === town) || MA_TAX_RATES[0];
  const effectiveTaxRate = townData.rate || 0;
  const price = num(homePrice);
  const down = num(downPayment);
  const loan = Math.max(price - down, 0);
  const annualTax = (price / 1000) * effectiveTaxRate;
  const monthlyTax = annualTax / 12;
  const monthlyPI = mortgagePayment(loan, num(rate), num(years));
  const monthlyInsurance = num(insurance) / 12;
  const pmi = down / Math.max(price, 1) < 0.2 ? loan * 0.006 / 12 : 0;
  const monthlyTotal = monthlyPI + monthlyTax + monthlyInsurance + num(hoa) + pmi;
  const frontEndDti = monthlyTotal / (num(income) / 12) * 100;
  const backEndDti = (monthlyTotal + num(monthlyDebt)) / (num(income) / 12) * 100;
  const monthlyRate = num(rate) / 100 / 12;
  const termMonths = num(years) * 12;
  const affordablePayment = Math.max((num(income) / 12) * 0.28 - num(monthlyDebt), 0);
  const affordableLoan = affordablePayment && monthlyRate ? affordablePayment * (Math.pow(1 + monthlyRate, termMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) : affordablePayment * termMonths;
  const maxHomePrice = affordableLoan + down;
  const buyerClosing = price * 0.025;
  const sellerClosing = price * 0.065;
  const maIncomeTax = num(income) * 0.05;
  const annualFica = Math.min(num(income), 168600) * 0.062 + num(income) * 0.0145;
  const estimatedFederal = num(income) * 0.12;
  const estimatedTakeHome = num(income) - maIncomeTax - annualFica - estimatedFederal;
  const hold = Math.max(num(holdingYears), 1);
  const buyCashCost = monthlyTotal * 12 * hold + buyerClosing + price * 0.01 * hold;
  const rentCost = Array.from({ length: hold }).reduce((sum, _, i) => sum + num(rent) * 12 * Math.pow(1 + num(rentIncrease) / 100, i), 0);
  const futureHomeValue = price * Math.pow(1 + num(appreciation) / 100, hold);
  const estimatedEquityGain = Math.max(futureHomeValue - price, 0);
  const buyNetCost = buyCashCost - estimatedEquityGain;

  const topMetric = useMemo(() => {
    if (active === "property") return { label: `Estimated annual property tax in ${town}`, value: townData.rate ? money(annualTax) : "Rate unavailable" };
    if (active === "mortgage") return { label: "Estimated monthly housing payment", value: money(monthlyTotal) };
    if (active === "affordability") return { label: "Estimated max home price", value: money(maxHomePrice) };
    if (active === "closing") return { label: "Estimated buyer closing costs", value: money(buyerClosing) };
    if (active === "salary") return { label: "Estimated annual take-home pay", value: money(estimatedTakeHome) };
    return { label: `${hold}-year winner`, value: buyNetCost < rentCost ? "Buy" : "Rent" };
  }, [active, town, townData.rate, annualTax, monthlyTotal, maxHomePrice, buyerClosing, estimatedTakeHome, buyNetCost, rentCost, hold]);

  return (
    <div>
      <header className="hero">
        <div className="container heroGrid">
          <div>
            <div className="pill"><MapPin size={16} /> Massachusetts housing calculators</div>
            <h1>MA Home Costs</h1>
            <p>Estimate property taxes, mortgage payments, affordability, closing costs, take-home pay, and rent-vs-buy tradeoffs for Massachusetts home shoppers.</p>
            {liveRate && <p className="liveRate">Mortgage rate source: {liveRate.source} • {liveRate.rate}% • {liveRate.date}</p>}
          </div>
          <div className="heroCard"><span>Current result</span><strong>{topMetric.value}</strong><small>{topMetric.label}</small></div>
        </div>
      </header>

      <main className="container main">
        <nav className="toolGrid">
          {tools.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setActive(id)} className={active === id ? "tool active" : "tool"}><Icon size={20} /><span>{label}</span></button>)}
        </nav>

        <section className="layout">
          <div className="card">
            <div className="sectionTitle"><Calculator /><div><h2>Inputs</h2><p>Adjust assumptions and switch calculators above.</p></div></div>
            <label className="field full">
              <span>Search all MA municipalities</span>
              <div className="inputWrap"><Search className="searchIcon" size={18}/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Boston, Cambridge, Worcester..." style={{paddingLeft:44}} /></div>
            </label>
            <div className="formGrid">
              <label className="field">
                <span>MA city / town</span>
                <select value={town} onChange={(e) => setTown(e.target.value)}>
                  {filteredTowns.map((x) => <option key={x.town}>{x.town}{x.rate === null ? " — rate unavailable" : ""}</option>)}
                </select>
              </label>
              <Field label="Home price / assessed value" value={homePrice} setValue={setHomePrice} />
              <Field label="Down payment" value={downPayment} setValue={setDownPayment} />
              <Field label="Mortgage interest rate" value={rate} setValue={setRate} prefix="" suffix="%" />
              <Field label="Loan term" value={years} setValue={setYears} prefix="" suffix="yrs" />
              <Field label="Homeowners insurance / year" value={insurance} setValue={setInsurance} />
              <Field label="HOA / month" value={hoa} setValue={setHoa} />
              <Field label="Household income / year" value={income} setValue={setIncome} />
              <Field label="Monthly non-housing debt" value={monthlyDebt} setValue={setMonthlyDebt} />
              <Field label="Monthly rent" value={rent} setValue={setRent} />
              <Field label="Rent increase" value={rentIncrease} setValue={setRentIncrease} prefix="" suffix="%" />
              <Field label="Home appreciation" value={appreciation} setValue={setAppreciation} prefix="" suffix="%" />
              <Field label="Years to compare" value={holdingYears} setValue={setHoldingYears} prefix="" suffix="yrs" />
            </div>
          </div>

          <div className="card">
            {active === "property" && <Results title="Massachusetts Property Tax Calculator" rows={[["Town rate", townData.rate ? `$${townData.rate.toFixed(2)} per $1,000` : "Unavailable"],["Assessed value", money(price)],["Estimated annual tax", townData.rate ? money(annualTax) : "Unavailable"],["Estimated monthly tax", townData.rate ? money(monthlyTax) : "Unavailable"]]} note="Formula: assessed value ÷ 1,000 × local residential tax rate. The database covers all listed MA municipalities and includes Devens as a special district placeholder." />}
            {active === "mortgage" && <Results title="Mortgage Payment Calculator" rows={[["Loan amount", money(loan)],["Principal & interest", money(monthlyPI)],["Property tax", money(monthlyTax)],["Insurance", money(monthlyInsurance)],["Estimated PMI", money(pmi)],["HOA", money(num(hoa))],["Total monthly payment", money(monthlyTotal)]]} note="When deployed on Vercel with FRED_API_KEY, the mortgage rate can update weekly from FRED/Freddie Mac MORTGAGE30US." />}
            {active === "affordability" && <Results title="Home Affordability Calculator" rows={[["Target affordable payment", money(affordablePayment)],["Estimated max loan", money(affordableLoan)],["Down payment", money(down)],["Estimated max home price", money(maxHomePrice)],["Front-end DTI", `${Number.isFinite(frontEndDti) ? frontEndDti.toFixed(1) : "0.0"}%`],["Back-end DTI", `${Number.isFinite(backEndDti) ? backEndDti.toFixed(1) : "0.0"}%`]]} note="Uses a 28% housing-payment rule of thumb, reduced by monthly non-housing debt." />}
            {active === "closing" && <Results title="Massachusetts Closing Cost Calculator" rows={[["Estimated buyer closing costs", money(buyerClosing)],["Estimated seller costs", money(sellerClosing)],["Prepaid property tax estimate", money(monthlyTax * 3)],["First-year insurance", money(num(insurance))],["Cash needed to buy", money(down + buyerClosing + monthlyTax * 3 + num(insurance))]]} note="Buyer costs are estimated at 2.5%; seller costs at 6.5%. Replace with more detailed local rules before production use." />}
            {active === "salary" && <Results title="Massachusetts Salary Calculator" rows={[["Gross salary", money(num(income))],["Estimated MA income tax", money(maIncomeTax)],["Estimated FICA", money(annualFica)],["Placeholder federal tax estimate", money(estimatedFederal)],["Estimated annual take-home", money(estimatedTakeHome)],["Estimated monthly take-home", money(estimatedTakeHome / 12)]]} note="Simplified estimate. Add filing status, deductions, pre-tax benefits, and federal brackets before using as a production tax tool." />}
            {active === "rentbuy" && <Results title="Rent vs Buy Calculator" rows={[["Years compared", `${hold} years`],["Estimated rent cost", money(rentCost)],["Estimated buy cash cost", money(buyCashCost)],["Estimated appreciation gain", money(estimatedEquityGain)],["Estimated net buy cost", money(buyNetCost)],["Lower estimated cost", buyNetCost < rentCost ? "Buy" : "Rent"]]} note="Simplified model comparing rent growth against ownership costs and estimated appreciation." />}
          </div>
        </section>

        <section className="seoSection">
          <div>
            <h2>Massachusetts Home Cost Calculators</h2>
            <p>
              MA Home Costs helps buyers, sellers, renters, and homeowners estimate the major costs of living in Massachusetts. Use the calculators to compare property taxes, mortgage payments, closing costs, income needs, and rent-versus-buy decisions by city or town.
            </p>
          </div>
          <div className="seoGrid">
            <InfoCard title="Property taxes by town" text="Estimate annual and monthly property taxes using Massachusetts municipal residential tax rates per $1,000 of assessed value." />
            <InfoCard title="Mortgage and affordability" text="Estimate monthly payments, PMI, housing debt-to-income ratio, and how much house may fit your income." />
            <InfoCard title="Rent vs buy in MA" text="Compare renting and buying using editable assumptions for rent growth, appreciation, property tax, insurance, and maintenance." />
          </div>
        </section>

        <section className="landingSection">
          <h2>Popular Massachusetts calculator pages</h2>
          <p>These internal links are ready for future programmatic landing pages and help search engines understand the site structure.</p>
          <div className="linkGrid">
            {["Boston", "Cambridge", "Worcester", "Springfield", "Lowell", "Quincy", "Newton", "Somerville", "Brookline", "Plymouth", "Framingham", "Waltham"].map((city) => (
              <a key={city} href={`/towns/${city.toLowerCase().replaceAll(" ", "-")}`}>
                {city} home cost calculator
              </a>
            ))}
          </div>
        </section>

        <section className="faqSection">
          <h2>Massachusetts home cost FAQ</h2>
          <details>
            <summary>How are Massachusetts property taxes calculated?</summary>
            <p>Most Massachusetts residential property taxes are estimated by dividing assessed value by 1,000 and multiplying by the local residential tax rate.</p>
          </details>
          <details>
            <summary>Does this calculator include mortgage insurance?</summary>
            <p>Yes. The mortgage calculator includes a simple PMI estimate when the down payment is below 20%.</p>
          </details>
          <details>
            <summary>Are closing costs exact?</summary>
            <p>No. Closing costs are estimates. Actual costs vary by lender, attorney, title company, insurance provider, loan type, and local tax rules.</p>
          </details>
          <details>
            <summary>Can this site support town-specific SEO pages?</summary>
            <p>Yes. The tax-rate dataset is separated into a data file, making it easier to generate pages for individual Massachusetts towns and cities.</p>
          </details>
        </section>
      </main>

      <footer className="footer"><div className="container"><strong>MA Home Costs</strong><p>Educational estimates only. Verify assumptions with official sources, lenders, assessors, and tax professionals.</p></div></footer>
    </div>
  );
}
