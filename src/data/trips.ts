export type TripCategory =
  | 'Mountains'
  | 'Waterfalls & Nature'
  | 'Islands & Beaches'
  | 'Community & Trips';

export type TripSeries = 'safa' | 'jangan_dirumahaja' | 'jandira';

export interface TripAlbumItem {
  id: string;
  title: string;
  itemCount: number;
  category: TripCategory;
  series: TripSeries[];
  url: string;
  cover?: string;
}

export const TRIPS_STATS = {
  totalTrips: 136,
  totalMedia: 30183,
} as const;

export const TRIP_ALBUMS: TripAlbumItem[] = [
  {
    "id": "trip-1",
    "title": "#jangan_dirumahaja ayo ke Pahawang 3~5/11/23",
    "itemCount": 139,
    "category": "Islands & Beaches",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMMPsiawnl8a6xK6KSNGriWHwQHW5hw1AiyYh0VOliR6LTqqzZ7Ki-5hs-AJRHwxA?key=eFd3allTeVRmRnU1X2pIdTdFb3A0TDRlTU5sc3N3",
    "cover": "trip-1.webp"
  },
  {
    "id": "trip-2",
    "title": "#jangan_dirumahaja ayo ke Gede pangrango",
    "itemCount": 162,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOy35pJFDghUO51rPdQTCXVxZ6HcON3wacIcjlpMTTTAMy3Sl9_TMDWQtZQgxkJFQ?key=R2NrLVNncTFkemNOSDFBZUgxUk5reWg2b0pyLVJR",
    "cover": "trip-2.webp"
  },
  {
    "id": "trip-3",
    "title": "#jangan_dirumahaja ayo ke cisadon 6/2",
    "itemCount": 56,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMEq5gm_qO7siCrn0xvC7HN7pw4shdmy33-CuDTlBwlcuQMYeedzEN-LQpDtwrM3g?key=YnF2akV5MmExY2N0Mkk2Rm5oTzE5RzZ2WURNVmZB",
    "cover": "trip-3.webp"
  },
  {
    "id": "trip-4",
    "title": "#jangan_dirumahaja ayo ke slamet 17-jun",
    "itemCount": 244,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNLqVvqv0KHI8gtgQn_ZRwEr2gBeIy_cA_-MBFVlWfpCV08FlxVXVf1erUl5rjAOQ?key=aV9tNkhJMFc2d21GTzBKZlhpaVZFU0hhU1pGbTlB",
    "cover": "trip-4.webp"
  },
  {
    "id": "trip-5",
    "title": "#jangan_dirumahaja ayo ke - KAWAH RATU 5/7/25",
    "itemCount": 63,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOJetPArUrShrMllhEITKUxWBPO_QIccC055PJDnW8ZyVZyDSwX5dPM3zbFa3e0xA?key=SWFMTFRyX2R3UC1FZHg0YndnZ1p0eENrN3ExWk9R",
    "cover": "trip-5.webp"
  },
  {
    "id": "trip-6",
    "title": "Docs Savana ADV & TOUR x Omeh Travel - Explore Pangalengan",
    "itemCount": 160,
    "category": "Waterfalls & Nature",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPl6ouqtIJVHVjdNbv36ls210yUBE6EHHDBRtLJxm_zeZwLnxcqVjIXYTJRxiDz6w?key=clZRdHQtVDdLNVA5Zm1rSnlQU29sc0h5SFlpLXNB",
    "cover": "trip-6.webp"
  },
  {
    "id": "trip-7",
    "title": "Docs Savana ADV & TOUR - Gn. Artapela",
    "itemCount": 237,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipM3_fxaIhiQ8bFLRfCwf1oQtfcnP_uAuHPqwWIiFMlllfRy6qpj3Ts66N30Tl6V6Q?key=c19aM1ktNko5YVhORDRqcjRCTjY1LVVma1I1M2tB",
    "cover": "trip-7.webp"
  },
  {
    "id": "trip-8",
    "title": "#jangan_dirumahaja ayo ke sunan ibu - citambur",
    "itemCount": 531,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipM5NFWChzUpOsrMkXFvl_iZKrT_ME2nVUN6lc-kOEwW6RuMW3gruAm1WJo2cLP_gQ?key=SjlWNUt0RWFWYm01MVJUQm9QQ3d5LWhSY3NSbkhB",
    "cover": "trip-8.webp"
  },
  {
    "id": "trip-9",
    "title": "#jangan_dirumahaja ayo ke Curug Cibeureum",
    "itemCount": 421,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOdfABuiQRY1QxcApZA-F_BV92dj2RvK0pPv9HgDj67RJZJ4tYQiQTUxdjEcOMg-g?key=eWk1cWZ1WGg0V28wRkhfLUh3NXpnR1pqVFg5S29B",
    "cover": "trip-9.webp"
  },
  {
    "id": "trip-10",
    "title": "Docs Savana ADV - Gn.Ciremai",
    "itemCount": 231,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPnVwc3CBvSOqJ1GYB1OrEl08efMIMPMkMFtxPgRTgNyRE6e6xwywgtTTTqOEKldg?key=VS1sbVhjRTd5WS1XMjNmR0lJU0ZvcURSMExQcjFB",
    "cover": "trip-10.webp"
  },
  {
    "id": "trip-11",
    "title": "Docs Savana ADV - GN.prau",
    "itemCount": 445,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNKbya2Xv4mlMk52DZVWTMlxD5xLffTPSY2PmVmJO1TPf4gm1CN21WmmBXHhKHu4w?key=enVLNGczR2hZZ24ydm5ieHVFQk15QndsVnhuUW5R",
    "cover": "trip-11.webp"
  },
  {
    "id": "trip-12",
    "title": "#jangan_dirumahaja ayo ke gunung pangrango",
    "itemCount": 120,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNLbocZxFy5EA8Ucuap-jqf5R23iDLhL-Pz9pkRKysu_18thK7prr5NXoNdzYxOMw?key=WW5IMUhGNDc2d1Z1SDQwNFVwalVDWVZCTnNnTFhB",
    "cover": "trip-12.webp"
  },
  {
    "id": "trip-13",
    "title": "#jangan_dirumahaja ayo ke Pangalengan",
    "itemCount": 833,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMuzLrDXG-RL8CALI0W3UxBu1bm9P61gp5cpapGkhXy7BtbbK5WW-XmhtxzBbKiJw?key=d05ZZEQtZHJ4bEpvNXZ6QjQ5cklwVE1yZnhEVlZB",
    "cover": "trip-13.webp"
  },
  {
    "id": "trip-14",
    "title": "#jangan_dirumahaja ayo ke Papandayan",
    "itemCount": 513,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOQbpIztWA-BDsRamujoGrUetnR_3pYA_P8teItP3XZXpaL_jTOAyX0SU7tNdDOLw?key=elhFZmJZTGJOZ3ZFR29obUtZQUlRa0ZaQUZZbW9B",
    "cover": "trip-14.webp"
  },
  {
    "id": "trip-15",
    "title": "safa outdoor kawah ratu 19/10",
    "itemCount": 75,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipP01CGfqggWDAl51P_tmxtGBE7UPsGRqW59MWGs4j85I0Uy6_HnP945VTQdDWTnbw?key=Tm05R09vcjdpcHpkTkVUVENPUzE5Ym9mUm4xbHZB",
    "cover": "trip-15.webp"
  },
  {
    "id": "trip-16",
    "title": "#jangan_dirumahaja ayo ke merbabu - jogja",
    "itemCount": 452,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipP0Sd4_gNjJ1zxOzIQBGVXzup_17PjwOZYdOMiTT5bpixceqvByXnuEFE449MJ7PQ?key=UEVvOHFoWUNuU1NTeFFXSUF6RFlkak5KOUR6MXZ3",
    "cover": "trip-16.webp"
  },
  {
    "id": "trip-17",
    "title": "#jangan_dirumahaja ayo ke gunung gede via cibodas",
    "itemCount": 225,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNvF0KC-_2brGHf3td2YDhEBleOo38Ld7bUK_Q6ERKmPpCZv0NAs6v_kK3N_wYPlA?key=NERPYzBpUVE2MXdEckp1MEloZW8ySUFTNG8xTDB3",
    "cover": "trip-17.webp"
  },
  {
    "id": "trip-18",
    "title": "#jangan_dirumahaja ayo ke gunung lembu",
    "itemCount": 115,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipO3BD72oXhu6fmHCM-1wVljRdecU-Zqwq9HQ9kMrE3cQakIZnISY3YabRnEmJL_2Q?key=T1hrdktyQUpBM1pfaG5yekVCWGpQSEZadzB5YjRn",
    "cover": "trip-18.webp"
  },
  {
    "id": "trip-19",
    "title": "#jangan_dirumahaja ayo ke gunung lawu",
    "itemCount": 355,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPZ27OCRpIB3edH7pzUWGSkWKlTHy-w0NhAmnJMJK3ghiQy7tZHsmbPyYdtRptS_g?key=SmlaNlVFdEh6MXpNX0ZrQ0JYQWtUMF9uTGlxbmRn",
    "cover": "trip-19.webp"
  },
  {
    "id": "trip-20",
    "title": "#jangan_dirumahaja ayo ke gunung kuta",
    "itemCount": 62,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNztw_YQtBW7xC7UbhonZdw0gY4MRiw027MkWhxP10AkhY8iLl87Nfe-T_8vuni6w?key=X2hqWVNHaEtsc2R4S29PMEs1LVgzUG9hUnZaVUdR",
    "cover": "trip-20.webp"
  },
  {
    "id": "trip-21",
    "title": "#jangan_dirumahaja ayo ke gunung prau",
    "itemCount": 233,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipN3s18Nh2Z2PMH8rrG8y0hZTMKPm4_xuk59XtnK3kFnG3WPfhOpKYTatBsgQ9XDGA?key=SjdmS21qWGZrdUJVTG1kN04ybGRDUlhhejNiZ3pR",
    "cover": "trip-21.webp"
  },
  {
    "id": "trip-22",
    "title": "#jangan_dirumahaja ayo ke curug Cibereum",
    "itemCount": 85,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMfI-Ote05lFFm4_K8ZsdOA-zCtSmPYWxoBsRxbAJCmLKCIUbl5Qi3ciyP2JJp6wA?key=bHRzd2Z5R0lBanptMnJHZE1tMFdPV1ZWYXltS2lR",
    "cover": "trip-22.webp"
  },
  {
    "id": "trip-23",
    "title": "#jangan_dirumahaja ayo ke kawah ratu",
    "itemCount": 94,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOMMInLQhzZcqa8aiS1DNiYnzI7JHjdTMuphgKHHm1vqHk6sa2aKl4oVxH-dx8QbQ?key=WkNxX1p6MkVlbXphaW9neFRUSmZaTWg5aGYyYXR3",
    "cover": "trip-23.webp"
  },
  {
    "id": "trip-24",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 373,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNWAgqD5QNVFT14YVXFLlItn5e-bo-WVJAQDC76YTfiwBBohlxtXcenGJ3zGYLqqA?key=MHB5eU9uaW5WTE1KWDJEaEFLODhzSk52VnJfVDFR",
    "cover": "trip-24.webp"
  },
  {
    "id": "trip-25",
    "title": "#jangan_dirumahaja ayo ke ujung genteng",
    "itemCount": 222,
    "category": "Islands & Beaches",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOGz1Ao7tmXhiXHzEkWWZySM9Lkm4bPOKB3CzrzK3TWNa06twLTArP_0o3s-gsjbQ?key=WnMwcWE5bS01bEgwOS1UM0xFczVSV2RpMlZqN1pn",
    "cover": "trip-25.webp"
  },
  {
    "id": "trip-26",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 157,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPys4Xg9648-FD0ARrwTe8sHCmACrOkslcv6DGhG7Y0Kmo_uBjGz72YtbJ53_XYaA?key=SDBaVTZOTEFGWG1meVEzeGFTeHVfZGxBWkNGNldn",
    "cover": "trip-26.webp"
  },
  {
    "id": "trip-27",
    "title": "#jangan_dirumahaja ayo naik ke gunung slamet",
    "itemCount": 173,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMWwndO1BARasr-CVMbFVmVJPHH5g3Vxq4Rw1bgU6gKMhLMT8DB3Mb4aSdaSjMykg?key=b1lJTDQxc1BPZlVZSUlTWHd3WlBYaHJfcjFiRUdB",
    "cover": "trip-27.webp"
  },
  {
    "id": "trip-28",
    "title": "#jangan_dirumahaja ayo naik ke gunung Papandayan",
    "itemCount": 558,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPH_DjoPeQS41CHfCfPKw0X6o6vWf7zjgyrrHwTJr0GqxuQOmCwHkkgSTvvOYfXEg?key=Ri1mMnBQYml4YkVLbG9KQnlCV0Y4RzA3V21qWlNn",
    "cover": "trip-28.webp"
  },
  {
    "id": "trip-29",
    "title": "Formal Docs Papandayan SAVANA ADV - SUNRISE TRIP - JANDIRA",
    "itemCount": 436,
    "category": "Mountains",
    "series": [
      "safa",
      "jandira"
    ],
    "url": "https://photos.google.com/share/AF1QipNybCXz7GKZVRyN2InmThdrsVTxWOI2afBud_WIjy1LUobDEMPcz9LltuOycO51AA?key=eFNVTnBZR0NBZUdERzQtT2xscHlUdDh0aWVKSDFB",
    "cover": "trip-29.webp"
  },
  {
    "id": "trip-30",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 210,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOvg6OFQWVtSqgtmhKKf_x8MTmXCf8aghRS7rcC11h8uvjPVEftFCUPck8a4G5vLQ?key=c2VpRjJvVmMxWmRWdG1KRzZEd3VJWnZRdjBfM0tR",
    "cover": "trip-30.webp"
  },
  {
    "id": "trip-31",
    "title": "#jangan_dirumahaja ayo ke Curug Cibeureum",
    "itemCount": 225,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipP5D0V2OZPuV2QT7iLwGDRgBDIk5aBd3zb1B4tDQHqtyG0WN0zGeMifEPKQzlhn_w?key=ak5SUzF6dXIxS3JiXzl5RkFjVU1qanpxSW5wV2ZB",
    "cover": "trip-31.webp"
  },
  {
    "id": "trip-32",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 247,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOcKAuYRXDGcn0IGHEPN5guLzuJQbb_eeI7aidKNWUIek9MvDH0dVVx4-LSOIraRQ?key=aVlOY3lXRUx5Y2Vicm4zOENuZ2llM2FDbW9sM2NB",
    "cover": "trip-32.webp"
  },
  {
    "id": "trip-33",
    "title": "#jangan_dirumahaja ayo ke gunung lembu",
    "itemCount": 296,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMS6ClIT5Jrp_Pz9NcmefW7PQV5IFi0-V_5i3-RlF_holNyQJFhqVZyH87yVQczrQ?key=UFBZZ25yRWVoQ0dfamxtT25HS0h0SnJuUzU5NjRR",
    "cover": "trip-33.webp"
  },
  {
    "id": "trip-34",
    "title": "#jangan_dirumahaja ayo ke kawah ratu",
    "itemCount": 296,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOTPZ34eMslUR4ecHexN_egQ5hWHNARchaKcr4ldvVMWd4L936fz_TS-SrQ4X586A?key=dURHMUd2VmRsNHNTVmZiQUo4YXpRVlRTVGJCQmJ3",
    "cover": "trip-34.webp"
  },
  {
    "id": "trip-35",
    "title": "#jangan_dirumahaja ayo ke gn kuta mariuk",
    "itemCount": 428,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOZ_Q6IJP6L_uJWGKVNc5K-DTAncuoEWMjEuVo2IBnRhAFPr6HMNuF1-aICLRqHsA?key=RjE0X2pNR0hscHBhYzJPcy04dG05OVoyVjNJTjRB",
    "cover": "trip-35.webp"
  },
  {
    "id": "trip-36",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 704,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMIgYJDUriG3clLEEDN08tswGhvvkxdgn-8cYwimyd2mw2TvwOLoTwK8nymGthz6w?key=cllHVFZpcDF2WFJFb1BDRmJ2Z2ZXRGhkN2c3SEhB",
    "cover": "trip-36.webp"
  },
  {
    "id": "trip-37",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 260,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipP-d3JZAnku5sMjmt8nidO0L3BzNQYMf5CxayyFVmyr9Byj6ChAL29NRXgUCyYR-A?key=blg2RnlNM2tZUklwdm1GOS1RQ2ZYRXpSQ2xuVjdR",
    "cover": "trip-37.webp"
  },
  {
    "id": "trip-38",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 641,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipM7wXbWqOs8RXjKwjBfcYnT5sx_UyRJaAG5AC8Q_NK83bkD7K3g5ergf1ma6mem5g?key=OXI5NFpZRVEzU3lNb215MjBPSEp3QmhoSDJ6aXVB",
    "cover": "trip-38.webp"
  },
  {
    "id": "trip-39",
    "title": "#jangan_dirumahaja ke cibodas",
    "itemCount": 257,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNYO4mCqArqXk5BPGjPeQ28b9VNmGD4hpyg6CfTlE5Q7cGW2tLo_qxv1RI9ys07Lg?key=dkNkVnVQMlB5WV9ITjI1UTcyTm00QWtfd205b3FB",
    "cover": "trip-39.webp"
  },
  {
    "id": "trip-40",
    "title": "#jangan_dirumahaja ayo ke gunung sumbing",
    "itemCount": 109,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipM7H8q11fhbzgi0w0ih7Ht6iILwSEF-bKOBZXiEbO_nJ01voic9JNl9awCs8Wl8mA?key=ZGF2ckZBcFNVbXZTcFk0d19CMWtfTEtsSEo5OTNR",
    "cover": "trip-40.webp"
  },
  {
    "id": "trip-41",
    "title": "#jangan_dirumahaja ayo ke kawah ratu",
    "itemCount": 430,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPpa2njD0irLDt7YaMrXKDjeo6gPWF2a3h0l8mpQEYh_swxUu8TzsVw2ir2Svv-Iw?key=TnhmOWRZQ2ZRYXE5czVGRkE5ZzRxZDlFMlFqdDNn",
    "cover": "trip-41.webp"
  },
  {
    "id": "trip-42",
    "title": "#jangan_dirumahaja penuh drama ke sunan ibu citambur",
    "itemCount": 773,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMp2cWVYaI7OXoQ5GZGVLL4l76h1ZqUDGj6pJ3vOArLDZTLAIpL6N-k0ZuFxMAD7g?key=ZEJpMXplLUp4c2NhYXBOU2p3bDNVNng2SllXNEhn",
    "cover": "trip-42.webp"
  },
  {
    "id": "trip-43",
    "title": "Legon pari 22 - 23 mei",
    "itemCount": 190,
    "category": "Islands & Beaches",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipOePdU-88hTBpJ9ymFAfxJQH7zNpCXpjqDKfmLJCYq_SdPBNnKvHjjKQlW6ha1C7A?key=dlJQM2I2cTFxT1MzdXNEakhxX0Q2MVQ1aHh2SlhR",
    "cover": "trip-43.webp"
  },
  {
    "id": "trip-44",
    "title": "#jangan_dirumahaja ayo ke gunung gede 23/08",
    "itemCount": 105,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPvu76Blh-AF2nyjx6y5gBDW7pb9DMAuccEzQaRl2q9jPAhIS0f36OoFAaHf2W6Pw?key=V2lEMGtkekFUUW15NlZvNkxYQkt3N2RDcmU5MWVB",
    "cover": "trip-44.webp"
  },
  {
    "id": "trip-45",
    "title": "#jangan_dirumahaja ayo ke Papandayan 23/08",
    "itemCount": 447,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMnAx4sJge9SOZ_wXcAmgqpH0VOgMwn_F3hYt8qVbVM3T_rO4jlSxtrMev2ZYSpyw?key=VS1EUEpWOFRWT3RXMlZsaGZlUHFDN3BWZmcxOHR3",
    "cover": "trip-45.webp"
  },
  {
    "id": "trip-46",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 301,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPvCu28qcAIWu8EgN7Xzw0OakyxTA_C_UAI0gSRypE6RO2rpf6btCrGqOEqJGz7JQ?key=SkxRM2FabFA5ZWN5ZEgzUXNNYmxyTnk0MVFHQlZ3",
    "cover": "trip-46.webp"
  },
  {
    "id": "trip-47",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur 21/08",
    "itemCount": 431,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOx-a1HP68sldmFWWlHsCFdD30MXW0XeovMu6WU_7Lx727gD7CAE2eNM3NRbMdvtQ?key=U1JxekcxaWZzYkNKci1yMEdEakFPVURFOUtnU3BR",
    "cover": "trip-47.webp"
  },
  {
    "id": "trip-48",
    "title": "#jangan_dirumahaja ayo ke sunan ibu citambur",
    "itemCount": 465,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipN2zMtm3ESFqR6gmTdzPs3B1sAR8QGHt124GX3D-bjIZamAsN5YacqI7LrVizFjYQ?key=b3VnSm1tdldzNnVTZjF0Sng2MFViQlZ4NzdKcm9n",
    "cover": "trip-48.webp"
  },
  {
    "id": "trip-49",
    "title": "Safa Outdoor Sunan Ibu 7 September",
    "itemCount": 308,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipM1Cgciy1fgO6dwEWo4Jil3yweZFqnIXOftHHoJ9L1A-yH8ZSm1jVb2x4egSAIDKw?key=b2hneUl6UnNoM1BGWTA1Ry1vQnRZT1NrTjloU2Rn",
    "cover": "trip-49.webp"
  },
  {
    "id": "trip-50",
    "title": "#jangan_dirumahaja ke pulosari",
    "itemCount": 213,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipN3yET4Tp9WqwtPYzc0TDQvdW8XYLvIo7QBbUVKS_yHmILp4H0SGmIxTN0dpYofsg?key=aGMzNkYwWHBZLUxZaDBrWHRPaFFlbkNSalc5TmhR",
    "cover": "trip-50.webp"
  },
  {
    "id": "trip-51",
    "title": "#jandira banten 8/8",
    "itemCount": 170,
    "category": "Waterfalls & Nature",
    "series": [
      "jandira"
    ],
    "url": "https://photos.google.com/share/AF1QipMar0kdRU7D9KH_IEvq8gYpWyQP54lbMxG2Si93U5MxZ9jSxBxG2uzdA8Uiv_xW3Q?key=c0luendRTG9zaC1aR2RDNUh6RHpzSE1XX1hUZzV3",
    "cover": "trip-51.webp"
  },
  {
    "id": "trip-52",
    "title": "#jangan_dirumahaja ke papandayan 6/8",
    "itemCount": 178,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPiQE8b_O8O8MhNOQ1DKXen3epzDv6jd1vejtfFxrvYgEbtJk4aWQfIH7qJcbszAA?key=QWhxd2pQWjFEVU5pVlJSYjV2cUNhZFY4MFdVcndR",
    "cover": "trip-52.webp"
  },
  {
    "id": "trip-53",
    "title": "Drone papandayan 6/8",
    "itemCount": 25,
    "category": "Mountains",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipPsIifhnBrRdVh-ZQMVGrMUYonmPz0IVHjgjO88rWQt6yVvCgaoD7rQI7Tf7OhfeA?key=WVZURkkyS1UyXzdaTUxnWGdKVlUzWTZMSHY4MkdR",
    "cover": "trip-53.webp"
  },
  {
    "id": "trip-54",
    "title": "Jandira papandayan 26-27/7",
    "itemCount": 212,
    "category": "Mountains",
    "series": [
      "jandira"
    ],
    "url": "https://photos.google.com/share/AF1QipMLelhpo79e00KRHfms2YsoecmEDhod5PcsCeWZ8JU7x8qqqUNbaFpygSUOOJ_nMA?key=d3dTT2g4dXl1bkx3THU2eHZFbm5EYjFpNmJjUlFR",
    "cover": "trip-54.webp"
  },
  {
    "id": "trip-55",
    "title": "Jandira kuta mariuk 25/7",
    "itemCount": 92,
    "category": "Mountains",
    "series": [
      "jandira"
    ],
    "url": "https://photos.google.com/share/AF1QipOf66uV7N2gtHVK9emlEsolRv3kCti2DPniCYgcixh1fzDc2NKhhS-mXizHZCQxxQ?key=RkJHemdrUTFlLWJaRWxMWTJmY0VPa2lWSmc3RTVR",
    "cover": "trip-55.webp"
  },
  {
    "id": "trip-56",
    "title": "#jangan_dirumahaja ayo ke gn.gede 14/7",
    "itemCount": 135,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNjMYkWrLvkVdnnRIFaGxpac74Nvcbm5fKR9irifkeDqE79u0nRRnotLR4x3AA5gA?key=YVAwYWZBdlNqYkJuaDliNGExN19MVkxUaVMzM3Zn",
    "cover": "trip-56.webp"
  },
  {
    "id": "trip-57",
    "title": "#jangan_dirumahaja ayo ke dieng",
    "itemCount": 211,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOqZuTs_S3jISSNDCp_P16-HgNrhLWOWYxHQFJNMY0UF_Pqjdv2dXrpLaVNpu62bw?key=WE1SMHhMYkhkTmplbFh5WFFOZVFxdFJ2Y19zekNB",
    "cover": "trip-57.webp"
  },
  {
    "id": "trip-58",
    "title": "#jangan_dirumahaja ayo ke curug tebing",
    "itemCount": 116,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOvLBa3-B-BXhQoYs81imZW9-KbbhYC95oOOrvNDsZLozbnYoaePt5l2gy7ut3BmA?key=U1hBbUxFZjdUMWdCRS1YQnJlMm9mUmxsRWZEdXhn",
    "cover": "trip-58.webp"
  },
  {
    "id": "trip-59",
    "title": "#jangan_dirumahaja ayo ke pulau pari",
    "itemCount": 57,
    "category": "Islands & Beaches",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMUzV7Zbh85ev6JTlOH8CzAodC5kAu3ibK2PCHDFe1MrIaxndn4fl8WYJVdS8RyvQ?key=REVKTUw2RWxuMnR2NFBaZXliMC1yOTdBbThJNTFn",
    "cover": "trip-59.webp"
  },
  {
    "id": "trip-60",
    "title": "#jangan_dirumahaja ayo ke gunung Lawu",
    "itemCount": 204,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMx6OI2MRZlgyE3MUN-l9-DCg7_Qs36fVfVGLSEj_S8YKdJSomEA1FZXhs_dZHwzA?key=clZHXzZWQmcxa2hibndmTDhvazZQUVQ2bnRFRC1n",
    "cover": "trip-60.webp"
  },
  {
    "id": "trip-61",
    "title": "ODT SUNAN IBU 8 FEB SAVAonthetrip",
    "itemCount": 271,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOR8chNxlFqaV4Jai3p6Aj0hz_nbeiehd1nfhUuXf1zVG6IJ3XZIHMByGklBxurXA?key=eTRFZWpVckktOVAwaWw2SVBMQkRBbDh6Skc1WVJ3",
    "cover": "trip-61.webp"
  },
  {
    "id": "trip-62",
    "title": "#jangan_dirumahaja ayo ke pangalengan",
    "itemCount": 124,
    "category": "Waterfalls & Nature",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNLHbP2N4nYOgzPul3niJjVDL9p6_gZ_7ZuOC53TPMc4YWejrNxq4e2m7UG7avruA?key=ZTNUOXdJTDMwQU94Q1N6TkkwTDh5WUtSSHRzdjZB",
    "cover": "trip-62.webp"
  },
  {
    "id": "trip-63",
    "title": "safa outdoor sunan ibu 21/12",
    "itemCount": 467,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPwRFldA6q-9rkzZ2B6zPdI2v8lkaTXM-PwwZ0xyWzUDMVwRdB6CXPgT5wn6if4Lw?key=VGNWMDROSGFYdGg4T05sZEJOSFR3TWRVdWh2alhR",
    "cover": "trip-63.webp"
  },
  {
    "id": "trip-64",
    "title": "safa outdoor papandayan 14/12",
    "itemCount": 240,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOnmf_jIs1XusNqGORb0WsQvwyIL8ziANElJ2Py2PAnSp4BhWsO8W6dFZbIhpcj_Q?key=RmNzNl8wWjFMUjk0cjhpN3Nhay1CemVzV0pjVGtB",
    "cover": "trip-64.webp"
  },
  {
    "id": "trip-65",
    "title": "safa outdoor kawah ratu 14/12",
    "itemCount": 135,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipN0DQ29v5aADvpdeghLRZvUbrlxtga62ttDE45NO6oDGOdg874yHfAyp5YpwiUxIg?key=QUt0RTlZMlp6RXUxNy1UeXJZMEZESkEzY2hEUHBR",
    "cover": "trip-65.webp"
  },
  {
    "id": "trip-66",
    "title": "safa outdoor sunan ibu 7/12",
    "itemCount": 133,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMfsZNz1AFOtKLxu_RxZz0uRQySzItBdgvu0BroAV9B5vdBor8r5HTt8mGuJPFbOA?key=UGRycTZnMDVGZWxUVkhDeHhkc3lNeTBvd0RhdVVR",
    "cover": "trip-66.webp"
  },
  {
    "id": "trip-67",
    "title": "safa outdoor papandayan 08/12/24",
    "itemCount": 11,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipM9htfAl0NH7sFa06BNeFclfJjZh-mAWElfrmdNxRQ0Sm14euqQ9Ts7gjDjVjpL-w?key=b1lXdWUxdEtvY1J5SGUtbUtnOFhaNkNwb3E0dVFR",
    "cover": "trip-67.webp"
  },
  {
    "id": "trip-68",
    "title": "safa outdoor papandayan 10/12",
    "itemCount": 434,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPhSQFc1w4ILt03iM23DEz45E4ozlqd_w25_wTeAgOeZoKes3-sIPYXidnGBESCnA?key=UzI3elo0OHhqWDNWZk9aZnNVci1mRjM3OTY3bXRn",
    "cover": "trip-68.webp"
  },
  {
    "id": "trip-69",
    "title": "#jangan_dirumahaja ayo ke Pulau semak daun",
    "itemCount": 354,
    "category": "Islands & Beaches",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNSV-66B-mTKtDc69s7UIGRdLlQugKmSM4uS-xLYoGwcCO-PVeEqeWMGNifhMp-PQ?key=eG83ZmpNR01xWElKWUVzM08zdXF2YzBIeEF0cmlR",
    "cover": "trip-69.webp"
  },
  {
    "id": "trip-70",
    "title": "safa outdoor kawah ratu 7/12",
    "itemCount": 156,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipP0Xes9YwlFUY4id47Btn_QG2t_25zFpVYsYYI8VvAxA3Jtkg3k0V7THA3rRQB0Ag?key=ZE51MUpCOFg0WWhHeHlhZXhYRl84WG9WUWFwTmNB",
    "cover": "trip-70.webp"
  },
  {
    "id": "trip-71",
    "title": "safa outdoor kawah ratu 30/11",
    "itemCount": 318,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPFhiVp5XE9RdSRYiyrKSS5mTMdPAd-TYd5VwkLfeTjV_T77getdB-GMqZQyblzLQ?key=ZXB1azNZZDFmUXZPU1dMaW03N2NqQkljVU1uTXp3",
    "cover": "trip-71.webp"
  },
  {
    "id": "trip-72",
    "title": "safa outdoor kawah ratu 24/11",
    "itemCount": 288,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNoznGMT6R1x3Y77JgzRrOo5UcVObemQyEw97LDXkZtXb3G4FCPi7Kz5KJ3enGJXw?key=UUZabW4ybjNLVzViaWdKREtxQ3dHc1JtWXFPZXFB",
    "cover": "trip-72.webp"
  },
  {
    "id": "trip-73",
    "title": "safa outdoor sunan ibu 23/11",
    "itemCount": 169,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOVAfUAE5qCi2kXztVZshrGinLKfiYsvZxIW8qkY9Ty89Ju1v-Wo7wwoLuAvbFNnQ?key=d3p5VFQzLS1IVFZDc2d0bmR5X3NCODFiRTIxZ2h3",
    "cover": "trip-73.webp"
  },
  {
    "id": "trip-74",
    "title": "safa outdoor kawah ratu 16/11",
    "itemCount": 45,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipM2XmlNhORre9Dpy788ajs28H-1vXwbqDqvzL0psEuuIw1UnmyrU8Drp5T49TjGzw?key=ZklLVDFuYW9Ra3NKSjBmMmNtcnBPNHoxWW9OaTRR",
    "cover": "trip-74.webp"
  },
  {
    "id": "trip-75",
    "title": "safa outdoor gn.gede 16/11",
    "itemCount": 42,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPtd_XqWh--CnyyludFGtx8DzGE8U5o0drw1GXDrn96IfsJPzHQb4tuJ8k3vsVO8w?key=VXIwX29Yby10bHI5TzEtX3EwWXY1ZEJHRnhLME1B",
    "cover": "trip-75.webp"
  },
  {
    "id": "trip-76",
    "title": "safa outdoor kawah ratu 9/11",
    "itemCount": 81,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipO5orizhJ58iNbohDu4ejVQpSYeZSicdki965k98pJUYz4OcLv0OjLvLxpaBdSAhg?key=OGF5VmpOWkFSWG5Uemh0S0NxQlB2U1pOYzlWVGFn",
    "cover": "trip-76.webp"
  },
  {
    "id": "trip-77",
    "title": "safa outdoor sunan ibu 9/11",
    "itemCount": 137,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNmrCjigb2DjKmnOtE4W4SijdLTZvXkqp_97B_7GWhawFSDv0RmSMkVoT_WfMmrPA?key=dlBqVDduR3N3anVpN1MwWk4xRVI1SlpUWWF6M0hR",
    "cover": "trip-77.webp"
  },
  {
    "id": "trip-78",
    "title": "safa outdoor papandayan 5/11",
    "itemCount": 244,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipN5YT1bwkCJVJq0tw05bNFoYGB5jaHGbexOevL95ng8DWJBUp4oI-keAJu68Rmw_w?key=dUVwQTZYMHpMMjd6LUZ6WnA4ZVNtRk1CU01SVFNB",
    "cover": "trip-78.webp"
  },
  {
    "id": "trip-79",
    "title": "safa outdoor kawah ratu 6/11",
    "itemCount": 59,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOGiSUnzPBmO00xkwMnut5NGHpXfl3enrL5SP0lvkiNenmBNAjgaI5Sf_d3PfQBOA?key=VHhFS1lBRlkwQk1BT1Bhd1Q0Y1lFZWJYVGY5cEV3",
    "cover": "trip-79.webp"
  },
  {
    "id": "trip-80",
    "title": "safa outdoor Papandayan 2/11",
    "itemCount": 137,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPbDoaYFeEVHxEwtVMekWvMViUn0O2fp-0iD9aUSA_PrcLHJ7xf0TsvDmgiYnslUQ?key=QXlhU243SGhNS1dSdXlrQTF3QjRneUZXeUI3d1p3",
    "cover": "trip-80.webp"
  },
  {
    "id": "trip-81",
    "title": "safa outdoor kawah ratu 3/11",
    "itemCount": 25,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipM3RG5Uxb8v9t0bdn8sF_jjY9ldXYuc4F_-pKHBa9VxG4np0vKKtDXRfq9OfEc9bA?key=WXFGVFJVVHBIZ1NXdDIxS1QwYkFwS3IzcUk1NmpB",
    "cover": "trip-81.webp"
  },
  {
    "id": "trip-82",
    "title": "safa outdoor papandayan 27/10",
    "itemCount": 134,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPJWlYGJ18rGWJAyjBY3RBOAsdjPLCTxW8brHJNecjlCvxJimPkwMEzPUaw3UEa6A?key=eG1kQU8yX0VlZ19Dc1pPREk5MXJoU0o5aHctbVZB",
    "cover": "trip-82.webp"
  },
  {
    "id": "trip-83",
    "title": "safa outdoor kawah ratu 27/10",
    "itemCount": 74,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMPnR5cxGdjIMRyILhjl3PGloF2IROFb1aRWmnPxjQ9GAY0mNWZdLd3qjWZ-kknHg?key=QjVmOTFjaDIxdmQ2c2xjZm55bkVLQ2hydEgzRHJR",
    "cover": "trip-83.webp"
  },
  {
    "id": "trip-84",
    "title": "safa outdoor kawah ratu 26/10",
    "itemCount": 173,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipO3RBi0n4T_VGkwPpamnNEJL3RzyVuPdXX78LGYefuSHvH-kYo0Ovs00gISGmfyyQ?key=SlYwUEdqV1RJUmZRWHdMQUx3QnJFbm5faXQtY3Zn",
    "cover": "trip-84.webp"
  },
  {
    "id": "trip-85",
    "title": "#jangan_dirumahaja ayo ke pulau pramuka 20/10",
    "itemCount": 217,
    "category": "Islands & Beaches",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMwApbKQpDhfDHCQpEX-kA--3YEMjkqwmsZBnCf3laoaozS_BKvVpKmgbOVjQkgZA?key=VUpsT3hoblI5QXdFNUFNYVB3UUhUSVVqUGE1cmJ3",
    "cover": "trip-85.webp"
  },
  {
    "id": "trip-86",
    "title": "safa outdoor kawah ratu 13/10",
    "itemCount": 149,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNivhRm96rCfEt3Z34rWLJ0zL4nQ8iTH7kjE9gLvXCQfHKc59NjW2t5xIx-i6VvIA?key=S0VJZ2d4MjdPRXFYNXJVdXU1MWlkdmRESnBoOG5n",
    "cover": "trip-86.webp"
  },
  {
    "id": "trip-87",
    "title": "safa outdoor sunan ibu 12/10",
    "itemCount": 539,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOoxt7TjJNtA8WcGi5d62DSpi7ONPV1RAj4jyejHrzD0h4jVZCMsDpF6RG2uBNFEA?key=aW5UMjZVQ3lpdjJUZHFXeWt1Wl9lOEpXcTBPcDRB",
    "cover": "trip-87.webp"
  },
  {
    "id": "trip-88",
    "title": "safa outdoor kawah ratu 12/10",
    "itemCount": 124,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPjUed65bRc3qy4HlOYWAexH_lfVcwYMLOhKYVKXFR2dbi4f3XJBK9tPCsTFkXdvQ?key=WEd3ZGJGUkk0X1QzY1lrLWZDaTZTbnZSTG0xejN3",
    "cover": "trip-88.webp"
  },
  {
    "id": "trip-89",
    "title": "safa outdoor sunan ibu 3/10",
    "itemCount": 322,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMOGxHLxUZ3Z7gPAkerkTWZExzPpnyIYTCggINe7fvJm0AdvrDOY3nN3whP924E5Q?key=UWRqVDVlU280Vmd5dlp2YU9raGpXMmpPODNjUFBR",
    "cover": "trip-89.webp"
  },
  {
    "id": "trip-90",
    "title": "safa outdoor kawah ratu 6/10",
    "itemCount": 192,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPbTjSCD4MSINULl7YQ6lIBkU9JwrBtiQSx5v8be9ITheVaJQtmE0AmN5sougSAvw?key=NW5pVlk5X2lSNlZ4V3JFdTZKYXdMT2o2YUFVQlRR",
    "cover": "trip-90.webp"
  },
  {
    "id": "trip-91",
    "title": "safa outdoor sunan ibu 5/10",
    "itemCount": 154,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOgNWJfj12q-N1kKBbrc6l3wVuv7Mb1qjRZDybcQ_JZl8RV1-GPI_jzju1J9HQCcw?key=WVppUkJpdUlkVXZBUkwwOGdZb1FlU1pUTEdJa01n",
    "cover": "trip-91.webp"
  },
  {
    "id": "trip-92",
    "title": "safa outdoor gede 3/10",
    "itemCount": 211,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMydrXkaXUDbSjVGvFclVS6OLzP6avctgbEVxsvtZQjS3POfeZ-6hqaDy2yHzkiLA?key=bHl4TlQ1bEZ3UnJyMWlvRjY1YXpPM2p4bWVYd2Vn",
    "cover": "trip-92.webp"
  },
  {
    "id": "trip-93",
    "title": "safa outdoor kawah ratu 28/9",
    "itemCount": 112,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMT1asoGFmv3_pXNE83MjmZ9gMlhKCNYlaMEN2irvzv87xIukOwpbfR5brc_Ae_SA?key=anUxWVA4b3dqV2lGblYwN3FrLVlUN0lWaGhJSmFR",
    "cover": "trip-93.webp"
  },
  {
    "id": "trip-94",
    "title": "safa outdoor Papandayan 28/9",
    "itemCount": 271,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNsEHazEbAVso6EzxbJcjGqeoVLImFyaVlwj7XbmZOY8-cwKrcWwOCJK4j91yGIYA?key=VzVraHhXb2I2b1l3bUNTSUt1LUExU0tPZkpjUGpn",
    "cover": "trip-94.webp"
  },
  {
    "id": "trip-95",
    "title": "SUNAN IBU 28 SEPT SAFA OUTDOORS",
    "itemCount": 163,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipO4IqScOEhRMOM7kBVbDNhbfLM7v7QHTE6kdBJSgF7Uppe__kKR154rYQ5V3nWbmQ?key=RFNvRjM0MHlHazhydS1Md1JlQ1RhczlWdXVRSzhB",
    "cover": "trip-95.webp"
  },
  {
    "id": "trip-96",
    "title": "safa outdoor sunan ibu 21/9",
    "itemCount": 301,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPfkW2TmwHtE8UMm7QkHz5DeolKXAbwSNNcIqQqD-it5_40rNjN-ovNVxaxokJ6FQ?key=ZVQ2Mklrcy1PWHJ5Y2dWcGUzNU5rbmxIYzJBZnR3",
    "cover": "trip-96.webp"
  },
  {
    "id": "trip-97",
    "title": "safa outdoor kawah ratu 21/9",
    "itemCount": 22,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOC1YwQocFCZRn0omMUMD3OhuJYOBsRn_9mGB5SobutMy7VEdd7tsG4oQ6ZHHAiXQ?key=bHJRQWxIdzQ2TjAzZ3lJaEx3RkdrR0g0amJIRHNB",
    "cover": "trip-97.webp"
  },
  {
    "id": "trip-98",
    "title": "Safa outdoor kawah ratu 19 sep",
    "itemCount": 73,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipN4XOeY_EFhzWva1DXG_6HWc-YG8GyylR2E1PYx2ST52VK_EPSiR3Z67pSdZGZRbw?key=VC1Da1FTX01GN1U4TDNzREhCdFN3S2RxTVY3SHJR",
    "cover": "trip-98.webp"
  },
  {
    "id": "trip-99",
    "title": "Safa Outdoor Gn.Gede 14-15 Sept",
    "itemCount": 398,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMsQigU5HkEAfwDrNRhoNhUEbPtkEezTM8X43hF0KaZpUX-_xSVJv8GwZO9EvAKQg?key=X3psZGM3ZjctZFZBanpPbWlFWHNSUHJkR0Nzc2Nn",
    "cover": "trip-99.webp"
  },
  {
    "id": "trip-100",
    "title": "safa outdoor Gede 6-7 juli",
    "itemCount": 203,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNSIC1M8I1l-4HY_YLXvvUUAEJNtUO0UBj5AXd_soqFb2VVi8e3k1jorNe0G91FqA?key=NEppamtfUTRKWEtKUjJGYmozRkFSSFNYZS1NemZ3",
    "cover": "trip-100.webp"
  },
  {
    "id": "trip-101",
    "title": "#jangan_dirumahaja ayo ke gn.slamet",
    "itemCount": 302,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipMX5_VDyxIBPxiSw3aYA3igc9UujyJmcKtehb5KPznJIgImQTV2OKELuOMna6MMNw?key=Vy1ZUEVNeUxDMW12ZW5LU2FCelJCcTQ1QWpxZHRR",
    "cover": "trip-101.webp"
  },
  {
    "id": "trip-102",
    "title": "Safa Outdoor kawah ratu 7 September",
    "itemCount": 10,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipO06ob6W92K2mUoAnGYjLRIOOuGorm4zGxTP5HLbA6EDSdcyOSL13OKGEE3ss56Tw?key=Q1BiYVRoZVBXSkU0UVdfV3Y5T0s5TVVzYkpLZEl3",
    "cover": "trip-102.webp"
  },
  {
    "id": "trip-103",
    "title": "Safa Outdoor Sunan Ibu 7 September",
    "itemCount": 190,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipO3k2Fbz6AKEFU2V5sd5boxJ2GJvz5P3pDoEkB6mGXT32dU45b2FRVVT8082_ijRg?key=S2VDQkJCaEVERThUaEdGeWI2UXd4bkFDX19LLVBR",
    "cover": "trip-103.webp"
  },
  {
    "id": "trip-104",
    "title": "safa outdoor privat Gn.gede",
    "itemCount": 77,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPn0OYZuhC-ccdEx2dDyi687kKnJnbEg3UbJXtNDYUlWJP8GAYsWc5g2LR8ZqJVpg?key=eXV3MllEb3NObU14SmlSbGhscFNsMDlPeEJTMk1n",
    "cover": "trip-104.webp"
  },
  {
    "id": "trip-105",
    "title": "safa outdoor kawah ratu 31 agustus",
    "itemCount": 24,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipMqtIhHWmKO4V3s43zfLTOQFzwZFKeOZWfiV6oeYpVmt0KdGskAgCxKYfsSp129-Q?key=eFY5TzNHeERfV0NkdjRRZ2Q2U09qM2J6aWxqTXpB",
    "cover": "trip-105.webp"
  },
  {
    "id": "trip-106",
    "title": "safa outdoor sunan ibu 31 agustus",
    "itemCount": 280,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOxQRVWRai2u9bzP_YPZYct_cE6vY-wQKtij7KRv5hilPfUnUqXmTAv83Qw4bNiLA?key=eE1iT1lrZnc1dUJhQndwN29oZnZFNjd0cnZQRkxR",
    "cover": "trip-106.webp"
  },
  {
    "id": "trip-107",
    "title": "Safa outdoor @Kawah ratu 3 Agustus",
    "itemCount": 144,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipNZklkv3CPl91XESLbAI6a0k68etuHbo1lnqrq-j1EXmpjiGMaG8_VxoMY9C6msLw?key=Q3djVFprRUYxU2dBdGp5eHZ2WE9vSWlsQVVDMXJ3",
    "cover": "trip-107.webp"
  },
  {
    "id": "trip-108",
    "title": "Safa outdoor kawah ratu 25 Agustus",
    "itemCount": 38,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOLnSj9zT4z1K0XSqvVtRGsTyIk1nN12bIfO0Azlba_FadWwHWlBhl3s-lY3otrEQ?key=RFVCTGI4bDdZeGE0MWt4cmdDa2hoaHhxNEVFbjZB",
    "cover": "trip-108.webp"
  },
  {
    "id": "trip-109",
    "title": "Safa outdoor kawah ratu 24 Agustus",
    "itemCount": 260,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPWFxwEiDsJ4y_XiCemJOXE1c6ZTKQoLcvV_WA3ElOIcXXqg9fJXnHXDX56vjn-Hg?key=azBtR3ZHUWUyU3RibVBoZmhLTHNuMWlpOFkwcWh3",
    "cover": "trip-109.webp"
  },
  {
    "id": "trip-110",
    "title": "Safa outdoor kawah ratu 18 Agustus",
    "itemCount": 220,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPMnjqskLBlBfU8gir3L67CmWwz_VY_r2BLSZtjYnZkmSRIGZOspl63XhwBD7Qxfg?key=WUl3TjhzVnZQblgwZ2oxRXozaGVhLXEzU2ZQWEJR",
    "cover": "trip-110.webp"
  },
  {
    "id": "trip-111",
    "title": "17 agustus",
    "itemCount": 99,
    "category": "Community & Trips",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipOeCFHlEhyYwoHhnqZN6L9PB85gi1WL5NAiYeGjdRyMgzWGghmKeECT0_1U37YESQ?key=Z1JmNXU4LVlicjJqRkRKV0ZPcFVhZ0lnQUtvbEpB",
    "cover": "trip-111.webp"
  },
  {
    "id": "trip-112",
    "title": "Safa Outdoor",
    "itemCount": 63,
    "category": "Community & Trips",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOTtMDW1XHex-WEFW2mjTJb-aAQbIfIVfjHQ2T50oql0iOqwXH2GKUuqDDsHtyx7w?key=VTJJdmgxUFdxLTdTQVZENV9FWnA2SjR6MVU2LXFB",
    "cover": "trip-112.webp"
  },
  {
    "id": "trip-113",
    "title": "gunung kuta 3 des",
    "itemCount": 24,
    "category": "Mountains",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipMyfLb2UanRnkCSshvmdsP2Kow-45X2iLBU_IGJK9JA5W3TSMWNjgH9bIMRaA5VEA?key=dUZqN1dNaFh6ejJ0Tzc0TDludm1DSVY2aG9Tdm9n",
    "cover": "trip-113.webp"
  },
  {
    "id": "trip-114",
    "title": "MTMA 12-11-23",
    "itemCount": 107,
    "category": "Community & Trips",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipMHhuUnhnd3cT9rqagtKPOH_lJPHLXdAO-GazELZ1-dKMtby9Kxiz870q0ZN-hmRg?key=STZZUWlwZmlnM0JaSWhLMTJMb2RtSC1HdnVJMzJR",
    "cover": "trip-114.webp"
  },
  {
    "id": "trip-115",
    "title": "#jangan_dirumahaja ayo ke gn.merbabu",
    "itemCount": 245,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPd2eGCMe9W8mb26TIZlnnymtfyfU_ruVtqi7NBtrxsFo4xE2U5uilyv8Rtk6iUjg?key=WkV3YUVxUXZ1ZlBpeUdPS3Atb1NXSlZHVXlLWEl3",
    "cover": "trip-115.webp"
  },
  {
    "id": "trip-116",
    "title": "#jangan_dirumahaja ayo ke Gn. Guntur",
    "itemCount": 139,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNp3ZKqOwlFdUSnyc7LJFnE01QBsC22dyIaAiR3SE6_67C2Ngf-aQdAZJC8ZUB2JQ?key=T19hN2p1VDBfVXNqa3N2V1NQVlFZd29WRFYxTjdR",
    "cover": "trip-116.webp"
  },
  {
    "id": "trip-117",
    "title": "#jangan_dirumahaja ayo ke gn.sindoro",
    "itemCount": 485,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPKxNnqPLhZCzPOSpgAEebMTGK-u5r80GgaRBPPG7o_VJBHf2wtLwj-9laviXNfJw?key=MzRCbkkxcVgxSWY2NmU1a2haNHlEVERHR0w4N053",
    "cover": "trip-117.webp"
  },
  {
    "id": "trip-118",
    "title": "Safa outdoor utiwi gn.Gede",
    "itemCount": 249,
    "category": "Mountains",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipOwdR9dHmX-JmBVwZq1COo6xwZ0PgUA3g-DrL9fxP93s9skmjjHWiEBsm2yuptrfQ?key=aUZoX2xxeDRadFhjY3otSjg3QlJTX1huaUxGS0RB",
    "cover": "trip-118.webp"
  },
  {
    "id": "trip-119",
    "title": "#jangan_dirumahaja private trip bromo",
    "itemCount": 287,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipNbHTSnFIEtWJWrmbBVA3UKcV22AgSBkahHWHPjA1Oac7KEWcSQLcisFiOwBmCSTg?key=OTUtQzBzRjhMd19KWlMtMzJhNDF3dnBRX1N1WnRB",
    "cover": "trip-119.webp"
  },
  {
    "id": "trip-120",
    "title": "Cibeureum Oktober 2022",
    "itemCount": 125,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipNGsw_JCQaatSKO2qRFMiez9VsawCNj9hcVM3yw2KwOBSPIXXI9ftL0JHTMvvZpJA?key=eVJudng4M2JQdEZNakZYN1FSaGV5WTh4TWNLRHp3",
    "cover": "trip-120.webp"
  },
  {
    "id": "trip-121",
    "title": "Sawarna 8-22",
    "itemCount": 191,
    "category": "Islands & Beaches",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipMuZ6hmtaFDcfIUUGeibCg5LIwmmlE4wjs9qABV5Hg1aBNbFH8T2eHzUrTrlqeCkA?key=MUFYczdkR0IwaFBfdl9XZFE1dGVpVFRPVjdXZ2JB",
    "cover": "trip-121.webp"
  },
  {
    "id": "trip-122",
    "title": "#jangan_dirumahaja ayo ke gn.Merbabu",
    "itemCount": 279,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOxDulRVowi84AHRq0IwybtSsq-y_IVJYzko6de4iITv_SLAgZ48BwlWakGP471rw?key=V1k4bWt3bjI2NVNQTFVKTjhiakNYdkNBODh0SnJB",
    "cover": "trip-122.webp"
  },
  {
    "id": "trip-123",
    "title": "#jangan_dirumahaja ayo ke Prau",
    "itemCount": 435,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipPuRex3_RH3wRR66RFEQgDST_kOMd6GYKdDa3VC2XklVozGqWpZ0ieMCmQYPA82Rw?key=U1JsRXBLWlRRQWZ3T2VjMGFJSzhUeGZUelRjaEVB",
    "cover": "trip-123.webp"
  },
  {
    "id": "trip-124",
    "title": "Cikaso ujung genteng 17 Des",
    "itemCount": 202,
    "category": "Islands & Beaches",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipNzNuHbvw1gvTTQx3oj2ERZLTQRd5uwFZewWqfy-C_POHTfcfqSa3s4VPdlrXA9TA?key=elVvckViMjFreDRIc2psamVLYnlxc0c5RXZOYjV3",
    "cover": "trip-124.webp"
  },
  {
    "id": "trip-125",
    "title": "#jangan_dirumahaja ayo ke Kawah ratu",
    "itemCount": 137,
    "category": "Mountains",
    "series": [
      "jangan_dirumahaja"
    ],
    "url": "https://photos.google.com/share/AF1QipOZZzESDZGtuYROHdNrBEt1IunMcWQI1BM7W5YjvwEIOE_ycXmvOpJr7R0VEHyfhg?key=X3lyY25TN1ZiNmo5SmkzSnUtSUstejRMbnJyNmlR",
    "cover": "trip-125.webp"
  },
  {
    "id": "trip-126",
    "title": "Sawarna 5- 6 juni",
    "itemCount": 112,
    "category": "Islands & Beaches",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipPV-OOso8lj6gF9UbJ6go1dCsyjxzh7XkIMRkxEN0Tvy00JyVZeWgyf_VQMgRxjbA?key=S21rd0xUdklubXFxa0p3RUxzVFk2UlBucnM1a1FR",
    "cover": "trip-126.webp"
  },
  {
    "id": "trip-127",
    "title": "Jogja Kulonprogo 17 - 18 Mei",
    "itemCount": 224,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipM4O8k6yiwMN9nqhU-XfS-bdoymTQwss7br-snqKw0Q9YwolklCP2cy9Zpl6Rf8HA?key=cTViY1BpVTA5MUx0Y0V1ZllOT1U4Rm9WMmhBckln",
    "cover": "trip-127.webp"
  },
  {
    "id": "trip-128",
    "title": "Curug kedondong, 27 nov",
    "itemCount": 65,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipPzFuNGNwk_K6BuYFd0V1bG_joRuKSw-9QawCvhMGgLfEaJJoZlUo9M94QHMJYqGQ?key=UE9lZENNTW5WS1pzeGtFd2lWVG5yVlpYV2hUdDNR",
    "cover": "trip-128.webp"
  },
  {
    "id": "trip-129",
    "title": "Curug Silangit ,26 nov",
    "itemCount": 69,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipMsmyjQA21y6_glizlFWy4J3hhQyE9wQsA_-yN4XUBrh6sJDEs2dBoznMOZ-QZZUA?key=c1JKMUp0UFFRRnVIRmdKdWxSU0o0YlhUM3VLcEdB",
    "cover": "trip-129.webp"
  },
  {
    "id": "trip-130",
    "title": "Dieng - 18 oct",
    "itemCount": 113,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipOIl3MuA5thY2Cd_eNQ5ck-RncgDu03OzSF66V-jCRnTyemQaXb1cNTiP8mkUAlRw?key=U2JmVnJTRHcyRHR3UWRhZGRsandSQTZtVGsxcEpn",
    "cover": "trip-130.webp"
  },
  {
    "id": "trip-131",
    "title": "Safa outdoor Dieng , 3 - 4 Oktober",
    "itemCount": 475,
    "category": "Waterfalls & Nature",
    "series": [
      "safa"
    ],
    "url": "https://photos.google.com/share/AF1QipPtyKR0gNVbgbKV_4Eu8ri9RAIMNKDmFRwuI1EbEbTtvdiWJ2It9XRQXocKiG8ToA?key=eFFBbW9Jd3RaSEo3Y1hibkthMERVSXVyd1lWaEhR",
    "cover": "trip-131.webp"
  },
  {
    "id": "trip-132",
    "title": "Pentulu indah ,15 August",
    "itemCount": 106,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipMVi0WfItcvt0K_OFpXkc37FOOWb_AWqhWcsJlAtHPP4_1xt86tedwoand6nekSng?key=dVlPOWY3YmxqOUYza1FfZGNQXzJxRlpmMWx4Y3pn",
    "cover": "trip-132.webp"
  },
  {
    "id": "trip-133",
    "title": "Curug panjang sabtu 9 nov 2019",
    "itemCount": 4,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipPA9hcqglJbtlI7bxLMVYS6YXYHBDa29wtaCt66viaHHOJlf94mDsUe2BujyGkFgg?key=UzIwWWxMRjBTdU9nX1Z5TEowUGtTYnByUUJvVkZn",
    "cover": "trip-133.webp"
  },
  {
    "id": "trip-134",
    "title": "Leuwi hejo 7 Agustus 2018",
    "itemCount": 78,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipM9_1iTtsQPYIMZhxkntjBIteisbnQ_cE1IBBaWiCCqPVYAKoHSuXZe4fcmlQV28w?key=UGtNUkpGc2xIRGR1cTE3d2JJQWYzaEhPNEFJeHBB",
    "cover": "trip-134.webp"
  },
  {
    "id": "trip-135",
    "title": "tangkuban perahu - april 2017",
    "itemCount": 23,
    "category": "Mountains",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipMOY742kYZ3MPCtXisJ-LduL6gqynl9DzHQF2DBGN7di7QZBPIB8TFMs_dSQfxY6Q?key=T1IwbFRuZlp1UjNOY2FRZ0c1YjFXTlJyWDhWRmFB",
    "cover": "trip-135.webp"
  },
  {
    "id": "trip-136",
    "title": "curug Nangka - feb 2016",
    "itemCount": 94,
    "category": "Waterfalls & Nature",
    "series": [],
    "url": "https://photos.google.com/share/AF1QipPEz3nWZtwAO3s3DAJmgp5OL_XZvohMhNQ9uXcNxC_Q9RBPoSikotR79uKMJ0mE5Q?key=OFVwQnZvM0c1UnhLQWFFR2gwcFhyZjdocW9mZDJ3",
    "cover": "trip-136.webp"
  }
];
