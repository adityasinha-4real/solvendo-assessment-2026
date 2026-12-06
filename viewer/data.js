window.DATA = {
 "problem_a": {
  "baseline": {
   "f1": 0.902,
   "label": "Baseline: exact normalised name + no jurisdiction conflict",
   "precision": 0.985,
   "recall": 0.832
  },
  "blocking_ceiling": 0.965,
  "expected": {
   "expected_f1": 0.96,
   "expected_precision": 0.99,
   "expected_recall": 0.935
  },
  "fp_fn": {
   "columns": [
    "a_record_id",
    "a_name",
    "a_jurisdiction",
    "a_city",
    "a_incorporated",
    "b_record_id",
    "b_name",
    "b_jurisdiction",
    "b_city",
    "b_incorporated"
   ],
   "f1": 0.9670192906036092,
   "false_negatives": [
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "GB",
     "a_name": "YORAVI INTERNATIONAL ENTERPRISES CORP",
     "a_record_id": "A000930",
     "b_city": "Manchester",
     "b_incorporated": "12/08/1983",
     "b_jurisdiction": "",
     "b_name": "Lorind Brothers Glass Corporation",
     "b_record_id": "B034658"
    },
    {
     "a_city": "Dubai",
     "a_incorporated": "",
     "a_jurisdiction": "AE",
     "a_name": "Eriesh & Co Solutions FZE",
     "a_record_id": "A000935",
     "b_city": "Dubai",
     "b_incorporated": "12/28/1989",
     "b_jurisdiction": "AE",
     "b_name": "Ulmura Fisheries Fze",
     "b_record_id": "B028416"
    },
    {
     "a_city": "Sao Paulo",
     "a_incorporated": "",
     "a_jurisdiction": "BR",
     "a_name": "Lintel Logistics Ltda",
     "a_record_id": "A001216",
     "b_city": "",
     "b_incorporated": "1981",
     "b_jurisdiction": "BR",
     "b_name": "Lintel Imports Infrastructure Ltda",
     "b_record_id": "B046661"
    },
    {
     "a_city": "Eindhoven",
     "a_incorporated": "1962-02-04",
     "a_jurisdiction": "NL",
     "a_name": "Lorara Exports Adhesives BV",
     "a_record_id": "A001326",
     "b_city": "",
     "b_incorporated": "02/04/1962",
     "b_jurisdiction": "NL",
     "b_name": "Quinesh Overseas Power B.V.",
     "b_record_id": "B021476"
    },
    {
     "a_city": "Utrecht",
     "a_incorporated": "1959",
     "a_jurisdiction": "NL",
     "a_name": "Faluna Brothers Electronics NV",
     "a_record_id": "A001335",
     "b_city": "Utrecht",
     "b_incorporated": "1959-06-24",
     "b_jurisdiction": "NL",
     "b_name": "Ember & Co Capital N.V.",
     "b_record_id": "B033798"
    },
    {
     "a_city": "Tokyo",
     "a_incorporated": "",
     "a_jurisdiction": "JP",
     "a_name": "Northgate Enterprises KK",
     "a_record_id": "A002208",
     "b_city": "Tokyo",
     "b_incorporated": "",
     "b_jurisdiction": "JP",
     "b_name": "Northgate Enterprises Kabushik Kaisha",
     "b_record_id": "B040829"
    },
    {
     "a_city": "Sao Paulo",
     "a_incorporated": "01/12/1970",
     "a_jurisdiction": "BR",
     "a_name": "BHARITH TRADING LTDA",
     "a_record_id": "A003128",
     "b_city": "Sao Paulo",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Solyer Brothers Motors Ltda",
     "b_record_id": "B043263"
    },
    {
     "a_city": "Toulouse",
     "a_incorporated": "22 Feb 1966",
     "a_jurisdiction": "FR",
     "a_name": "Halith Global Technologies SARL",
     "a_record_id": "A004133",
     "b_city": "Toulouse",
     "b_incorporated": "02/22/1966",
     "b_jurisdiction": "FR",
     "b_name": "Chitika & Sons Bearings SARL",
     "b_record_id": "B040294"
    },
    {
     "a_city": "Atlanta",
     "a_incorporated": "2001",
     "a_jurisdiction": "US",
     "a_name": "Ravard Exports Granite Inc",
     "a_record_id": "A004319",
     "b_city": "Atlanta",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Ravard Exports Grantie INC",
     "b_record_id": "B031281"
    },
    {
     "a_city": "Koln",
     "a_incorporated": "5 May 1994",
     "a_jurisdiction": "DE",
     "a_name": "Tessera Global Granite GmbH",
     "a_record_id": "A004667",
     "b_city": "Koln",
     "b_incorporated": "05/05/1994",
     "b_jurisdiction": "DE",
     "b_name": "Bhaross United Packaging gmbh",
     "b_record_id": "B019831"
    },
    {
     "a_city": "Nagoya",
     "a_incorporated": "12/08/1956",
     "a_jurisdiction": "JP",
     "a_name": "Noruna Group Granite K.K.",
     "a_record_id": "A004962",
     "b_city": "Nagoya",
     "b_incorporated": "1956-12-08",
     "b_jurisdiction": "JP",
     "b_name": "Quoin Allied Foods KK",
     "b_record_id": "B007103"
    },
    {
     "a_city": "",
     "a_incorporated": "1975-02-09",
     "a_jurisdiction": "BR",
     "a_name": "Dhanoda Exports Bearings Ltda",
     "a_record_id": "A005280",
     "b_city": "Sao Paulo",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Quinust Ceramics Ltda",
     "b_record_id": "B026980"
    },
    {
     "a_city": "",
     "a_incorporated": "1995",
     "a_jurisdiction": "US",
     "a_name": "FALIND EXPORTS GLASS LLC",
     "a_record_id": "A005562",
     "b_city": "Houston",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Dhanith International Pharma LLC",
     "b_record_id": "B041161"
    },
    {
     "a_city": "",
     "a_incorporated": "2021",
     "a_jurisdiction": "SG",
     "a_name": "Maplecroft Alloys Pte Limited",
     "a_record_id": "A005828",
     "b_city": "Singapore",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "Stonebridge & Co Shipping Pte Limited",
     "b_record_id": "B005315"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "2016",
     "a_jurisdiction": "SG",
     "a_name": "Kritiith  Overseas Pigments Pte Ltd",
     "a_record_id": "A006289",
     "b_city": "Singapore",
     "b_incorporated": "06/16/2016",
     "b_jurisdiction": "SG",
     "b_name": "Haloss International Ceramics Pte Ltd",
     "b_record_id": "B025145"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "BR",
     "a_name": "",
     "a_record_id": "A007542",
     "b_city": "Belo Horizonte",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Bharan & Sons Steel Ltda",
     "b_record_id": "B011365"
    },
    {
     "a_city": "",
     "a_incorporated": "08/18/2015",
     "a_jurisdiction": "IN",
     "a_name": "Arura  Imports Finance Private Limited",
     "a_record_id": "A007784",
     "b_city": "Bengaluru",
     "b_incorporated": "2015",
     "b_jurisdiction": "IN",
     "b_name": "Shantavi Solutions Pvt. Ltd.",
     "b_record_id": "B045751"
    },
    {
     "a_city": "Denver",
     "a_incorporated": "",
     "a_jurisdiction": "US",
     "a_name": "dhanesh global granite llc",
     "a_record_id": "A008071",
     "b_city": "Denver",
     "b_incorporated": "2008",
     "b_jurisdiction": "US",
     "b_name": "Quinind Global Fasteners LLC",
     "b_record_id": "B039823"
    },
    {
     "a_city": "Marseille",
     "a_incorporated": "02/06/1987",
     "a_jurisdiction": "FR",
     "a_name": "Noresh & Co Shipping SA",
     "a_record_id": "A008112",
     "b_city": "Marseille",
     "b_incorporated": "02/06/1987",
     "b_jurisdiction": "FR",
     "b_name": "Hiraind United Rubber SA",
     "b_record_id": "B033076"
    },
    {
     "a_city": "FUK",
     "a_incorporated": "1967",
     "a_jurisdiction": "JP",
     "a_name": "Yashard Group Minerals KK",
     "a_record_id": "A008456",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "JP",
     "b_name": "Chiteen United Resins KK",
     "b_record_id": "B003362"
    },
    {
     "a_city": "Atlanta",
     "a_incorporated": "",
     "a_jurisdiction": "US",
     "a_name": "Pinnacle Rubber Aktiengesellschaft",
     "a_record_id": "A008526",
     "b_city": "Atlanta",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Summit Overseas Steel AG",
     "b_record_id": "B014541"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "",
     "a_jurisdiction": "SG",
     "a_name": "Yashwan National Shipping Pte Ltd",
     "a_record_id": "A009380",
     "b_city": "Singapore",
     "b_incorporated": "28/07/2003",
     "b_jurisdiction": "SG",
     "b_name": "Maran Enterprises PTE. LTD.",
     "b_record_id": "B009376"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "JP",
     "a_name": "Ulmuna and Sons Motors Co Ltd",
     "a_record_id": "A009642",
     "b_city": "Osaka",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "LORIND EXPORTS FASTENERS CO LTD",
     "b_record_id": "B030851"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "",
     "a_name": "Lakshmi Exports Pharmaceuticals SARL",
     "a_record_id": "A010547",
     "b_city": "",
     "b_incorporated": "03/10/1987",
     "b_jurisdiction": "",
     "b_name": "Lorard Group Pigments SARL",
     "b_record_id": "B000132"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "IN",
     "a_name": "KRITIITH GLOBAL ENGINEERING PRIVATE LIMITED",
     "a_record_id": "A010862",
     "b_city": "Ahmedabad",
     "b_incorporated": "6 May 2019",
     "b_jurisdiction": "",
     "b_name": "Yasheen  and Co Seeds Private Limited",
     "b_record_id": "B038996"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "",
     "a_jurisdiction": "",
     "a_name": "Jororn Cables Pte Ltd",
     "a_record_id": "A010903",
     "b_city": "",
     "b_incorporated": "1983-10-16",
     "b_jurisdiction": "SG",
     "b_name": "JORORN CCABLES PTE LTD",
     "b_record_id": "B008141"
    },
    {
     "a_city": "Toulouse",
     "a_incorporated": "25/05/1973",
     "a_jurisdiction": "FR",
     "a_name": "Fulcrum Allied Holdings SA",
     "a_record_id": "A012232",
     "b_city": "Toulouse",
     "b_incorporated": "",
     "b_jurisdiction": "FR",
     "b_name": "Pelzon Allied Cables S.A.",
     "b_record_id": "B030534"
    },
    {
     "a_city": "Edinburgh",
     "a_incorporated": "15/08/1954",
     "a_jurisdiction": "",
     "a_name": "Shantuna United Forgings Ltd.",
     "a_record_id": "A012589",
     "b_city": "Edinburgh",
     "b_incorporated": "",
     "b_jurisdiction": "GB",
     "b_name": "Bharara National Industries Ltd.",
     "b_record_id": "B029962"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "SG",
     "a_name": "Nimbus Polymers Pte. Ltd.",
     "a_record_id": "A012784",
     "b_city": "Singapore",
     "b_incorporated": "09/11/2023",
     "b_jurisdiction": "SG",
     "b_name": "Bhaross Imports Marine Pte. Ltd.",
     "b_record_id": "B036770"
    },
    {
     "a_city": "Nantes",
     "a_incorporated": "31/02/1990",
     "a_jurisdiction": "",
     "a_name": "Chitzon Allied Agro SARL",
     "a_record_id": "A013221",
     "b_city": "Nantes",
     "b_incorporated": "",
     "b_jurisdiction": "FR",
     "b_name": "Yorzon Intl. Infrastructure SARL",
     "b_record_id": "B015212"
    },
    {
     "a_city": "Bengaluru",
     "a_incorporated": "06/11/1969",
     "a_jurisdiction": "",
     "a_name": "Belust Imports Fasteners SA",
     "a_record_id": "A013892",
     "b_city": "Bengaluru",
     "b_incorporated": "11/06/1969",
     "b_jurisdiction": "IN",
     "b_name": "Bharith O/S Seeds S.A.",
     "b_record_id": "B043586"
    },
    {
     "a_city": "New York",
     "a_incorporated": "",
     "a_jurisdiction": "US",
     "a_name": "Chitust Group Glass LLC",
     "a_record_id": "A014385",
     "b_city": "234 Tower, New York",
     "b_incorporated": "15 Sep 1979",
     "b_jurisdiction": "US",
     "b_name": "Pinnacle Global Logistics LLC.",
     "b_record_id": "B018739"
    },
    {
     "a_city": "Edinburgh",
     "a_incorporated": "2020",
     "a_jurisdiction": "GB",
     "a_name": "Maplecroft Imports Cement Limited",
     "a_record_id": "A015039",
     "b_city": "Edinburgh",
     "b_incorporated": "",
     "b_jurisdiction": "GB",
     "b_name": "Maplecroft Impo",
     "b_record_id": "B045689"
    },
    {
     "a_city": "Curitiba",
     "a_incorporated": "",
     "a_jurisdiction": "BR",
     "a_name": "Quinoss Intl. Pigments SA",
     "a_record_id": "A015200",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Ithan Global Seeds SA",
     "b_record_id": "B035561"
    },
    {
     "a_city": "",
     "a_incorporated": "19 Jun 1964",
     "a_jurisdiction": "",
     "a_name": "Erizon and Sons Alloys KK",
     "a_record_id": "A015338",
     "b_city": "Tokyo",
     "b_incorporated": "",
     "b_jurisdiction": "JP",
     "b_name": "Toravi United Solutions KK",
     "b_record_id": "B049869"
    },
    {
     "a_city": "Birmingham",
     "a_incorporated": "1962-10-07",
     "a_jurisdiction": "GB",
     "a_name": "Joross Global Fisheries Limited",
     "a_record_id": "A015765",
     "b_city": "Birmingham",
     "b_incorporated": "1962",
     "b_jurisdiction": "GB",
     "b_name": "",
     "b_record_id": "B037375"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "26 Jun 2008",
     "a_jurisdiction": "SG",
     "a_name": "Orvara Exports Fasteners Pte Ltd",
     "a_record_id": "A016693",
     "b_city": "",
     "b_incorporated": "06/26/2008",
     "b_jurisdiction": "SG",
     "b_name": "Draoss and Sons Shipping Pte. Ltd.",
     "b_record_id": "B014150"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "NL",
     "a_name": "Torzon Exports Fisheries N.V.",
     "a_record_id": "A017061",
     "b_city": "Utrecht",
     "b_incorporated": "1987",
     "b_jurisdiction": "NL",
     "b_name": "Mortise Group Agro N.V.",
     "b_record_id": "B044980"
    },
    {
     "a_city": "Rotterdam",
     "a_incorporated": "20 Jan 1969",
     "a_jurisdiction": "NL",
     "a_name": "Galan Group Industries N.V.",
     "a_record_id": "A017446",
     "b_city": "",
     "b_incorporated": "20 Jan 1969",
     "b_jurisdiction": "NL",
     "b_name": "Beloss Exports Metals N.V.",
     "b_record_id": "B027023"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "",
     "a_jurisdiction": "SG",
     "a_name": "Ithoss Overseas Cement PTE LTD",
     "a_record_id": "A017527",
     "b_city": "Singapore",
     "b_incorporated": "11/08/2023",
     "b_jurisdiction": "SG",
     "b_name": "Bharwan Group Metals Pte Ltd",
     "b_record_id": "B020904"
    },
    {
     "a_city": "Amsterdam",
     "a_incorporated": "2009",
     "a_jurisdiction": "NL",
     "a_name": "lintel & co holdings n.v.",
     "a_record_id": "A017976",
     "b_city": "Amsterdam",
     "b_incorporated": "",
     "b_jurisdiction": "NL",
     "b_name": "Noryer Overseas Trading N.V.",
     "b_record_id": "B041470"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "SG",
     "a_name": "Vikryer Overseas",
     "a_record_id": "A018358",
     "b_city": "Singapore",
     "b_incorporated": "21/10/1980",
     "b_jurisdiction": "SG",
     "b_name": "Vikryer Overseas Steel Pte. Ltd.",
     "b_record_id": "B037343"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "07/09/1978",
     "a_jurisdiction": "SG",
     "a_name": "Yashoda and Sons Polymers Pte. Ltd.",
     "a_record_id": "A019148",
     "b_city": "",
     "b_incorporated": "07/09/1978",
     "b_jurisdiction": "SG",
     "b_name": "Galura & Co Resins Pte. Ltd.",
     "b_record_id": "B047086"
    },
    {
     "a_city": "Nagoya",
     "a_incorporated": "03/21/1992",
     "a_jurisdiction": "JP",
     "a_name": "Prasavi Exports Foods Co. Ltd",
     "a_record_id": "A019702",
     "b_city": "Nagoya",
     "b_incorporated": "21 Mar 1992",
     "b_jurisdiction": "JP",
     "b_name": "Noresh and Sons Fisheries Co. Ltd",
     "b_record_id": "B007145"
    },
    {
     "a_city": "Marseille",
     "a_incorporated": "4 Jul 1958",
     "a_jurisdiction": "FR",
     "a_name": "Peluna Group Inndustries SA",
     "a_record_id": "A019935",
     "b_city": "Marseille",
     "b_incorporated": "",
     "b_jurisdiction": "FR",
     "b_name": "Peluna Group IndustriesS .A",
     "b_record_id": "B045785"
    },
    {
     "a_city": "Abu Dhabi",
     "a_incorporated": "",
     "a_jurisdiction": "AE",
     "a_name": "Arell  vOerseas Minerals LLC",
     "a_record_id": "A020485",
     "b_city": "Abu Dhabi",
     "b_incorporated": "08/16/2014",
     "b_jurisdiction": "AE",
     "b_name": "",
     "b_record_id": "B035910"
    },
    {
     "a_city": "Abu Dhabi",
     "a_incorporated": "",
     "a_jurisdiction": "AE",
     "a_name": "Draust Granite FZE",
     "a_record_id": "A020716",
     "b_city": "",
     "b_incorporated": "25/08/1966",
     "b_jurisdiction": "AE",
     "b_name": "YASHARD BROTHERS TECHNOLOGIES FZE",
     "b_record_id": "B018426"
    },
    {
     "a_city": "PAR",
     "a_incorporated": "1977",
     "a_jurisdiction": "FR",
     "a_name": "Sanjivani Overseas Fasteners SA",
     "a_record_id": "A020924",
     "b_city": "Paris",
     "b_incorporated": "1977-12-18",
     "b_jurisdiction": "FR",
     "b_name": "Northgate United Alloys SA",
     "b_record_id": "B023368"
    },
    {
     "a_city": "Koln",
     "a_incorporated": "",
     "a_jurisdiction": "DE",
     "a_name": "HIRAODA EXPORTS POLYMERS G.M.B.H.",
     "a_record_id": "A021434",
     "b_city": "Koln",
     "b_incorporated": "",
     "b_jurisdiction": "DE",
     "b_name": "Kaloda Overseas Electronics GmbH",
     "b_record_id": "B045845"
    },
    {
     "a_city": "Curitiba",
     "a_incorporated": "",
     "a_jurisdiction": "",
     "a_name": "Newel Impotrs Foods Ltda",
     "a_record_id": "A021616",
     "b_city": "Curitiba",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "NEWEL IMORTS FOODS LTDA",
     "b_record_id": "B030526"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "05/03/2005",
     "a_jurisdiction": "SG",
     "a_name": "Ulmuna Group Alloys Pte. Ltd.",
     "a_record_id": "A022248",
     "b_city": "Singapore",
     "b_incorporated": "2005",
     "b_jurisdiction": "SG",
     "b_name": "Dhanavi Imporst Castings Pte. Ltd.",
     "b_record_id": "B030429"
    },
    {
     "a_city": "HYD",
     "a_incorporated": "1988",
     "a_jurisdiction": "IN",
     "a_name": "Fennel Overseas Holdings Private Limited",
     "a_record_id": "A022282",
     "b_city": "Hyderabad",
     "b_incorporated": "",
     "b_jurisdiction": "IN",
     "b_name": "Zenith  Resins Private Limited",
     "b_record_id": "B049507"
    },
    {
     "a_city": "Seattle",
     "a_incorporated": "",
     "a_jurisdiction": "US",
     "a_name": "Draan Imports Castings LLC",
     "a_record_id": "A022969",
     "b_city": "Seattle",
     "b_incorporated": "01/04/1954",
     "b_jurisdiction": "US",
     "b_name": "Kalwan & Sons Capital LLC",
     "b_record_id": "B018109"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "",
     "a_jurisdiction": "SG",
     "a_name": "Ulmuna Imports Finance Pte .Ltd.",
     "a_record_id": "A023981",
     "b_city": "Singapore",
     "b_incorporated": "04/16/1958",
     "b_jurisdiction": "SG",
     "b_name": "Tessera  Glass Pte. Ltd.",
     "b_record_id": "B047122"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "21/06/2013",
     "a_jurisdiction": "SG",
     "a_name": "Galara and Co Timber Pte Ltd",
     "a_record_id": "A024724",
     "b_city": "Singapore",
     "b_incorporated": "",
     "b_jurisdiction": "SG",
     "b_name": "Quoin International Timber Pte Limited",
     "b_record_id": "B008326"
    },
    {
     "a_city": "Rotterdam",
     "a_incorporated": "2012-05-25",
     "a_jurisdiction": "NL",
     "a_name": "Varwan Exports Seeds B.V.",
     "a_record_id": "A024770",
     "b_city": "Rotterdam",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "Vasant Allied Agro B.V",
     "b_record_id": "B004707"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "US",
     "a_name": "Praszon National Cheem. Corporation",
     "a_record_id": "A024892",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Praszon National Chemicals Corporation",
     "b_record_id": "B015416"
    },
    {
     "a_city": "Lyon",
     "a_incorporated": "27/05/2013",
     "a_jurisdiction": "FR",
     "a_name": "Crescent Finance SARL",
     "a_record_id": "A025020",
     "b_city": "Lyon",
     "b_incorporated": "2013-05-27",
     "b_jurisdiction": "FR",
     "b_name": "YORZON GROUP ENGINEERING SARL",
     "b_record_id": "B046403"
    },
    {
     "a_city": "Tokyo",
     "a_incorporated": "",
     "a_jurisdiction": "JP",
     "a_name": "Xanzon Metals KK",
     "a_record_id": "A025120",
     "b_city": "",
     "b_incorporated": "16 Feb 1995",
     "b_jurisdiction": "JP",
     "b_name": "Harbour Imports Agro K.K.",
     "b_record_id": "B007508"
    },
    {
     "a_city": "Belo Horizonte",
     "a_incorporated": "7 Jun 1984",
     "a_jurisdiction": "BR",
     "a_name": "Jetty National Timber Ltda",
     "a_record_id": "A025157",
     "b_city": "Belo Horizonte",
     "b_incorporated": "06/07/1984",
     "b_jurisdiction": "BR",
     "b_name": "Pelell Intl. Foods Ltda.",
     "b_record_id": "B005522"
    },
    {
     "a_city": "",
     "a_incorporated": "09/17/1999",
     "a_jurisdiction": "AE",
     "a_name": "Silverline and Co Shipping FZE",
     "a_record_id": "A025254",
     "b_city": "Abu Dhabi",
     "b_incorporated": "1999-09-17",
     "b_jurisdiction": "AE",
     "b_name": "Raveen Imports Engg. FZE",
     "b_record_id": "B048599"
    },
    {
     "a_city": "",
     "a_incorporated": "25 Oct 1978",
     "a_jurisdiction": "",
     "a_name": "BHAROSS GLOBAL TECHNOLOGIES S.A",
     "a_record_id": "A025372",
     "b_city": "",
     "b_incorporated": "1978-10-25",
     "b_jurisdiction": "BR",
     "b_name": "Peregrine Allied Pigments SA",
     "b_record_id": "B049275"
    },
    {
     "a_city": "",
     "a_incorporated": "1977-04-22",
     "a_jurisdiction": "GB",
     "a_name": "Varuna Brothers Power PLC",
     "a_record_id": "A026103",
     "b_city": "Birmingham",
     "b_incorporated": "",
     "b_jurisdiction": "GB",
     "b_name": "Varan Group Holdings PLC",
     "b_record_id": "B023929"
    },
    {
     "a_city": "Boston",
     "a_incorporated": "26 Jun 1997",
     "a_jurisdiction": "US",
     "a_name": "Quarry  United Infrastructure LLC",
     "a_record_id": "A027075",
     "b_city": "Boston",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Ravard O/S Timber LLC",
     "b_record_id": "B003321"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "NL",
     "a_name": "Yorika & Co Steel N.V.",
     "a_record_id": "A027196",
     "b_city": "Utrecht",
     "b_incorporated": "",
     "b_jurisdiction": "NL",
     "b_name": "Northgate National Seeds N.V.",
     "b_record_id": "B027036"
    },
    {
     "a_city": "",
     "a_incorporated": "08/10/1975",
     "a_jurisdiction": "US",
     "a_name": "Yorika Cables LLC",
     "a_record_id": "A027614",
     "b_city": "",
     "b_incorporated": "1975",
     "b_jurisdiction": "US",
     "b_name": "Varwan Global Granite LLC",
     "b_record_id": "B005576"
    },
    {
     "a_city": "Eindhoven",
     "a_incorporated": "08/12/2011",
     "a_jurisdiction": "NL",
     "a_name": "Kritioss Overseas Electronics BV",
     "a_record_id": "A028275",
     "b_city": "Eindhoven",
     "b_incorporated": "8 Dec 2011",
     "b_jurisdiction": "NL",
     "b_name": "Lorust Allied Castings B.V.",
     "b_record_id": "B008632"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "",
     "a_jurisdiction": "",
     "a_name": "Lakshmi Industries Pte. Ltd.",
     "a_record_id": "A028737",
     "b_city": "Singapore",
     "b_incorporated": "",
     "b_jurisdiction": "SG",
     "b_name": "Lakshmi nds Pte Ltd",
     "b_record_id": "B047041"
    },
    {
     "a_city": "Indore",
     "a_incorporated": "09/19/1991",
     "a_jurisdiction": "IN",
     "a_name": "Peleen  International Fisheries Pvt Ltd",
     "a_record_id": "A029226",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "IN",
     "b_name": "Lorith & Co Capital Private Limited",
     "b_record_id": "B044078"
    },
    {
     "a_city": "",
     "a_incorporated": "",
     "a_jurisdiction": "JP",
     "a_name": "Loresh  Textiles KK",
     "a_record_id": "A029961",
     "b_city": "OSA",
     "b_incorporated": "",
     "b_jurisdiction": "JP",
     "b_name": "Loresh Te",
     "b_record_id": "B011881"
    },
    {
     "a_city": "Eindhoven",
     "a_incorporated": "1976-01-06",
     "a_jurisdiction": "NL",
     "a_name": "Rudhyx Brothers Logistics N.V.",
     "a_record_id": "A031839",
     "b_city": "Eindhoven",
     "b_incorporated": "",
     "b_jurisdiction": "NL",
     "b_name": "Corvid Imports Chemicals N.V.",
     "b_record_id": "B017313"
    },
    {
     "a_city": "",
     "a_incorporated": "2011",
     "a_jurisdiction": "US",
     "a_name": "Wenzon United Pharmaceuticals Inc",
     "a_record_id": "A031902",
     "b_city": "Chicago",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Wenzon United Phrama INC",
     "b_record_id": "B029156"
    },
    {
     "a_city": "Denver",
     "a_incorporated": "",
     "a_jurisdiction": "US",
     "a_name": "Falust National Timber LLC.",
     "a_record_id": "A033110",
     "b_city": "Denver",
     "b_incorporated": "11 Aug 1979",
     "b_jurisdiction": "US",
     "b_name": "Coryx Exports Systems LLC",
     "b_record_id": "B009704"
    },
    {
     "a_city": "Glasgow",
     "a_incorporated": "06/09/1966",
     "a_jurisdiction": "GB",
     "a_name": "Joross Exports Seeds Limited",
     "a_record_id": "A033134",
     "b_city": "",
     "b_incorporated": "1966-06-09",
     "b_jurisdiction": "",
     "b_name": "Clearwater Imports Forgings Limited",
     "b_record_id": "B040530"
    },
    {
     "a_city": "Dubai",
     "a_incorporated": "",
     "a_jurisdiction": "AE",
     "a_name": "RAVZON ENGINEERING FZE",
     "a_record_id": "A033272",
     "b_city": "Dubai",
     "b_incorporated": "03/09/2016",
     "b_jurisdiction": "AE",
     "b_name": "Helios Exorts Engg FZE",
     "b_record_id": "B007459"
    },
    {
     "a_city": "Chicago",
     "a_incorporated": "2018",
     "a_jurisdiction": "US",
     "a_name": "RAVITH CHEMICALS LLC",
     "a_record_id": "A034093",
     "b_city": "Chicago",
     "b_incorporated": "",
     "b_jurisdiction": "US",
     "b_name": "Bharan Allied Pigments LLC",
     "b_record_id": "B030284"
    },
    {
     "a_city": "",
     "a_incorporated": "2014",
     "a_jurisdiction": "",
     "a_name": "Coryx Group Technologies FZE",
     "a_record_id": "A034358",
     "b_city": "",
     "b_incorporated": "2014-04-11",
     "b_jurisdiction": "AE",
     "b_name": "Peregrine United Power FZE",
     "b_record_id": "B029972"
    },
    {
     "a_city": "SAO",
     "a_incorporated": "8 Jun 1961",
     "a_jurisdiction": "BR",
     "a_name": "Prasan and Sons Castings Ltda.",
     "a_record_id": "A034502",
     "b_city": "Sao Paulo",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Borealis National Engg Ltda",
     "b_record_id": "B033397"
    },
    {
     "a_city": "Fukuoka",
     "a_incorporated": "2000",
     "a_jurisdiction": "JP",
     "a_name": "Eriorn International Packaging KK",
     "a_record_id": "A034837",
     "b_city": "Fukuoka",
     "b_incorporated": "2000-06-01",
     "b_jurisdiction": "JP",
     "b_name": "wenzon international chemicals kk",
     "b_record_id": "B047384"
    },
    {
     "a_city": "Singapore",
     "a_incorporated": "1977-03-27",
     "a_jurisdiction": "",
     "a_name": "Aravind Imports Adhesives PTE LTD",
     "a_record_id": "A034864",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "SG",
     "b_name": "Aravind Import Adhesives Pte Ltd",
     "b_record_id": "B014760"
    },
    {
     "a_city": "Boston",
     "a_incorporated": "2017-09-03",
     "a_jurisdiction": "US",
     "a_name": "Coryx Resins LLC",
     "a_record_id": "A035611",
     "b_city": "Boston",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "Aruna Allied Castings LLC",
     "b_record_id": "B041884"
    },
    {
     "a_city": "",
     "a_incorporated": "1983",
     "a_jurisdiction": "BR",
     "a_name": "Dhanard Exports Textiles SA",
     "a_record_id": "A036656",
     "b_city": "Curitiba",
     "b_incorporated": "11/02/1983",
     "b_jurisdiction": "BR",
     "b_name": "Maplecroft Bearings SA",
     "b_record_id": "B008799"
    },
    {
     "a_city": "Belo Horizonte",
     "a_incorporated": "04/10/1963",
     "a_jurisdiction": "",
     "a_name": "Dhanan Intl. Glass SA",
     "a_record_id": "A038080",
     "b_city": "Belo Horizonte",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Shantyer United Trading SA",
     "b_record_id": "B015870"
    },
    {
     "a_city": "Sao Paulo",
     "a_incorporated": "",
     "a_jurisdiction": "BR",
     "a_name": "Devaraj and Sons Cement SA",
     "a_record_id": "A038372",
     "b_city": "Sao Paulo",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Torika National Steel SA",
     "b_record_id": "B044298"
    },
    {
     "a_city": "Berlin",
     "a_incorporated": "09/09/2016",
     "a_jurisdiction": "DE",
     "a_name": "",
     "a_record_id": "A038733",
     "b_city": "Berlin",
     "b_incorporated": "",
     "b_jurisdiction": "DE",
     "b_name": "hiraell & co granite gmbh",
     "b_record_id": "B040128"
    },
    {
     "a_city": "Dubai",
     "a_incorporated": "1977",
     "a_jurisdiction": "AE",
     "a_name": "Bharara & Sons Glass L.L.C.",
     "a_record_id": "A041870",
     "b_city": "Dubai",
     "b_incorporated": "19/06/1977",
     "b_jurisdiction": "AE",
     "b_name": "XANOSS UNITED CAPITAL LLC.",
     "b_record_id": "B047618"
    },
    {
     "a_city": "",
     "a_incorporated": "1 Jun 1966",
     "a_jurisdiction": "GB",
     "a_name": "",
     "a_record_id": "A042337",
     "b_city": "Bristol",
     "b_incorporated": "",
     "b_jurisdiction": "GB",
     "b_name": "LORIND EXPORTS MOTORS LIMITED",
     "b_record_id": "B000942"
    },
    {
     "a_city": "Sheffield",
     "a_incorporated": "2005-10-03",
     "a_jurisdiction": "GB",
     "a_name": "Galorn National Systems Limited",
     "a_record_id": "A044305",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "GB",
     "b_name": "Hiraara United Paper Limited",
     "b_record_id": "B032402"
    },
    {
     "a_city": "Ahmedabad",
     "a_incorporated": "1974-03-17",
     "a_jurisdiction": "IN",
     "a_name": "Lumen Global Agro Private Limited",
     "a_record_id": "A044767",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "IN",
     "b_name": "Prasan Group Motors Private Limited",
     "b_record_id": "B016908"
    },
    {
     "a_city": "Chennai",
     "a_incorporated": "04/01/1966",
     "a_jurisdiction": "IN",
     "a_name": "Faluna Allied Rubber Limited",
     "a_record_id": "A045545",
     "b_city": "Chennai",
     "b_incorporated": "",
     "b_jurisdiction": "IN",
     "b_name": "Blackwater Engineering Limited",
     "b_record_id": "B029655"
    },
    {
     "a_city": "Bristol",
     "a_incorporated": "",
     "a_jurisdiction": "GB",
     "a_name": "Draoss Overseas Technologies PLC",
     "a_record_id": "A046172",
     "b_city": "Bristol",
     "b_incorporated": "03/18/1973",
     "b_jurisdiction": "GB",
     "b_name": "Kritiith Overseas Alloys plc",
     "b_record_id": "B019298"
    },
    {
     "a_city": "",
     "a_incorporated": "13/03/2020",
     "a_jurisdiction": "AE",
     "a_name": "Prasan Exports Infrastrucutre LLC",
     "a_record_id": "A046331",
     "b_city": "Abu Dhabi",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "Prasan Exports Infrastructure LLC",
     "b_record_id": "B026624"
    },
    {
     "a_city": "Hyderabad",
     "a_incorporated": "2006",
     "a_jurisdiction": "",
     "a_name": "Bharan Granite Private Limited",
     "a_record_id": "A046696",
     "b_city": "Hyderabad",
     "b_incorporated": "06/20/2006",
     "b_jurisdiction": "IN",
     "b_name": "Quineen United Elec. Private Limited",
     "b_record_id": "B006954"
    },
    {
     "a_city": "Marseille",
     "a_incorporated": "",
     "a_jurisdiction": "FR",
     "a_name": "Itheen & Co Textiles SARL",
     "a_record_id": "A047162",
     "b_city": "Marseille",
     "b_incorporated": "",
     "b_jurisdiction": "FR",
     "b_name": "GOKUL BROTHERS CABLES SARL",
     "b_record_id": "B003853"
    },
    {
     "a_city": "",
     "a_incorporated": "2009",
     "a_jurisdiction": "GB",
     "a_name": "Newel and Co Chemicals plc",
     "a_record_id": "A047390",
     "b_city": "Bristol",
     "b_incorporated": "5 Mar 2009",
     "b_jurisdiction": "GB",
     "b_name": "Kiln Allied Packaging PLC",
     "b_record_id": "B020843"
    }
   ],
   "false_positives": [
    {
     "a_city": "Birmingham",
     "a_incorporated": "09/01/1999",
     "a_jurisdiction": "GB",
     "a_name": "Hirayx Steel LTD",
     "a_record_id": "A001905",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "HIRAYX STEEL LIMITED",
     "b_record_id": "B048498"
    },
    {
     "a_city": "Dubai",
     "a_incorporated": "",
     "a_jurisdiction": "AE",
     "a_name": "Noresh & Co Agro F.Z.E.",
     "a_record_id": "A003323",
     "b_city": "London",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "Noresh and Co Agro Fze",
     "b_record_id": "B046485"
    },
    {
     "a_city": "Bengaluru",
     "a_incorporated": "06/11/1969",
     "a_jurisdiction": "",
     "a_name": "Belust Imports Fasteners SA",
     "a_record_id": "A013892",
     "b_city": "Lille",
     "b_incorporated": "",
     "b_jurisdiction": "FR",
     "b_name": "Belust Imports Fasteners SA",
     "b_record_id": "B011196"
    },
    {
     "a_city": "FUK",
     "a_incorporated": "",
     "a_jurisdiction": "JP",
     "a_name": "HALOSS BROS. AGRO KK",
     "a_record_id": "A015254",
     "b_city": "",
     "b_incorporated": "1990",
     "b_jurisdiction": "JP",
     "b_name": "Faloss Bros Agro KK",
     "b_record_id": "B048466"
    },
    {
     "a_city": "LIL",
     "a_incorporated": "",
     "a_jurisdiction": "FR",
     "a_name": "Ravwan Group Solutions SARL",
     "a_record_id": "A023539",
     "b_city": "Lille",
     "b_incorporated": "",
     "b_jurisdiction": "",
     "b_name": "Ravan Group Solutions S.A.R.L.",
     "b_record_id": "B031702"
    },
    {
     "a_city": "",
     "a_incorporated": "2004",
     "a_jurisdiction": "BR",
     "a_name": "praszon  group alloys sa",
     "a_record_id": "A023716",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "PRASZON GROUP ALLOYS S.A",
     "b_record_id": "B032610"
    },
    {
     "a_city": "",
     "a_incorporated": "2013",
     "a_jurisdiction": "",
     "a_name": "Oriel Imports Fasteners Pte Ltd",
     "a_record_id": "A025265",
     "b_city": "Singapore",
     "b_incorporated": "",
     "b_jurisdiction": "SG",
     "b_name": "Oriel Imports Fasteners Pte Ltd",
     "b_record_id": "B004876"
    },
    {
     "a_city": "Manchester",
     "a_incorporated": "1968",
     "a_jurisdiction": "GB",
     "a_name": "Joross International Bearings Limited",
     "a_record_id": "A032522",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "GB",
     "b_name": "Joross Intl. Bearings Ltd.",
     "b_record_id": "B026145"
    },
    {
     "a_city": "Curitiba",
     "a_incorporated": "2019-02-26",
     "a_jurisdiction": "BR",
     "a_name": "Falara Exports Fisheries Ltda",
     "a_record_id": "A035997",
     "b_city": "Curitiba",
     "b_incorporated": "",
     "b_jurisdiction": "BR",
     "b_name": "Halara Exports Fisheries Ltda",
     "b_record_id": "B037613"
    },
    {
     "a_city": "Sao Paulo",
     "a_incorporated": "02/02/1987",
     "a_jurisdiction": "BR",
     "a_name": "Rafter Exports Resins Ltda",
     "a_record_id": "A036138",
     "b_city": "Sao Paulo",
     "b_incorporated": "02/02/1987",
     "b_jurisdiction": "BR",
     "b_name": "Chitzon Finance Ltda",
     "b_record_id": "B026185"
    },
    {
     "a_city": "",
     "a_incorporated": "04/09/2016",
     "a_jurisdiction": "SG",
     "a_name": "Pelell Intl. Fasteners INC",
     "a_record_id": "A038658",
     "b_city": "",
     "b_incorporated": "",
     "b_jurisdiction": "SG",
     "b_name": "Pelell International Fasteners Inc",
     "b_record_id": "B010385"
    }
   ],
   "fn": 95,
   "fp": 11,
   "precision": 0.9929712460063898,
   "recall": 0.9423893268647665,
   "tp": 1554
  },
  "heldout": {
   "f1": 0.967,
   "f1_ci": [
    0.961,
    0.973
   ],
   "precision": 0.993,
   "precision_ci": [
    0.989,
    0.997
   ],
   "recall": 0.942,
   "recall_ci": [
    0.931,
    0.953
   ]
  },
  "matches": {
   "pairs": 31265,
   "sha256": "86a4867754f8b045a96b43e62e4798ccce36448198c2237f2dce2ca8a654d14d"
  },
  "method": "multi-key blocking (name keys, plus registry digits, address and date for renamed companies), 31 pairwise features, and a logistic regression trained offline in pure Python and shipped as JSON weights.",
  "runtime": {
   "alt_env": "Python 3.12 pinned to one core",
   "alt_seconds": 30.0,
   "flags": "--network none --cpus=1",
   "image": "python:3.10-slim",
   "seconds": 38.5
  },
  "sources": {
   "baseline": "solvendo-problem-a/README.md: Result table, Baseline row",
   "blocking_ceiling": "solvendo-problem-a/README.md: Result table, Candidate-generation ceiling row",
   "expected": "solvendo-problem-a/claims.json: expected_precision / expected_recall / expected_f1",
   "fp_fn": "viewer/heldout_errors/: held-out predictions (heldout_pairs.csv, copied from the eval/train.py run that wrote the shipped weights) and the FP/FN dumps from eval/evaluate.py --dump; P/R/F1 recomputed here against sample_key.csv",
   "heldout": "solvendo-problem-a/claims.json: how_you_measured (cross-checked with both READMEs)",
   "matches": "solvendo-problem-a/matches.csv (row count, sha256)",
   "runtime": "README.md: Problem A, Run time",
   "steps": "solvendo-problem-a/README.md: How it got here"
  },
  "steps": [
   {
    "change": "Exact normalised name, no jurisdiction conflict",
    "f1": 0.902,
    "f1_text": "0.902",
    "step": "Baseline"
   },
   {
    "change": "Multi-key blocking + bigram/IDF features + LR",
    "f1": 0.957,
    "f1_text": "0.957",
    "step": "LR v1"
   },
   {
    "change": "Fuzzy token alignment (word *substitution* vs typo) + jurisdiction inferred from city. FP 35 → 19",
    "f1": 0.961,
    "f1_text": "0.961",
    "step": "LR v2"
   },
   {
    "change": "Abbreviation/subsequence token matching; squash before stop-word removal",
    "f1": 0.9665,
    "f1_text": "0.9665",
    "step": "LR v3"
   },
   {
    "change": "Speed gate (−3 TP, within noise). Run time 57 s → 30 s",
    "f1": 0.9655,
    "f1_text": "0.9655",
    "step": "Gate"
   },
   {
    "change": "City/address column-swap repair. FP 16 → 11",
    "f1": 0.967,
    "f1_text": "0.9670",
    "step": "City fix"
   }
  ]
 },
 "problem_b": {
  "counts": {
   "contradicted": 12,
   "supported": 12,
   "unverifiable": 6
  },
  "expected_brier": 0.165,
  "expected_brier_exact": 0.16546,
  "expected_correct": 27.1,
  "expected_correct_exact": 27.09,
  "max_confidence": 0.96,
  "method": "Primary sources only: depositary and organisation pages downloaded raw and quoted. Each claim split into atomic sub-facts and judged as of its as_of date; confidences from a rubric fixed before calibrating.",
  "rows": [
   {
    "as_of": "2026-12-04",
    "claim": "The BBNJ Agreement — the UNCLOS agreement on marine biodiversity beyond national jurisdiction, often called the High Seas Treaty — entered into force on 17 January 2026.",
    "confidence": 0.95,
    "id": "c-01",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en",
    "quote": "Entry into force : 17 January 2026, in accordance with article 68(1) of the Agreement which stipulates: \"This Agreement shall enter into force 120 days after the date of deposit of the sixtieth instrument of ratification, approval, acceptance or accession.\"",
    "reasoning": "UNTC depositary record gives entry into force as 17 January 2026, exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "BBNJ Agreement entered into force",
     "date = 17 January 2026"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The World Trade Organization currently has 164 members.",
    "confidence": 0.92,
    "id": "c-02",
    "pattern": false,
    "primary_source": "https://www.wto.org/library/countrylib.js (data file that renders https://www.wto.org/english/thewto_e/whatis_e/tif_e/org6_e.htm); https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm",
    "quote": "countrylib.js: \"var numMembers = 166;  // Current number of WTO Members\" and \"var lastMemberDate = \\\"30/08/2024\\\"\"; Timor-Leste page: \"Timor-Leste became the 166th WTO member on 30 August 2024.\"",
    "reasoning": "WTO's own member counter is 166 (last accession 30 Aug 2024); 164 was the count before Comoros and Timor-Leste joined.",
    "stated_source": "WTO, 'Members and Observers'.",
    "subfacts": [
     "WTO membership count as of 2026-12-04 = 164"
    ],
    "urls": [
     "https://www.wto.org/library/countrylib.js",
     "https://www.wto.org/english/thewto_e/whatis_e/tif_e/org6_e.htm",
     "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Sweden deposited its instrument of accession to the North Atlantic Treaty on 7 March 2024, becoming NATO's 32nd member country.",
    "confidence": 0.96,
    "id": "c-03",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "Sweden deposited its Instrument of Accession to the North Atlantic Treaty on 7 March 2024, becoming NATO's 32nd member country.",
    "reasoning": "NATO's member-countries page states every sub-fact verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "Sweden deposited instrument of accession",
     "on 7 March 2024",
     "became 32nd member"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Before notifying its withdrawal from the International Criminal Court, the Hungarian government commissioned an internal legal assessment which concluded that withdrawal would not affect its existing cooperation obligations in pending cases.",
    "confidence": 0.8,
    "id": "c-04",
    "pattern": false,
    "primary_source": "Checked: UNTC Rome Statute depositary record (https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en) and searched Hungarian government / ICC sources; no public internal legal assessment found.",
    "quote": "UNTC: \"On 29 May 2026, the Government of Hungary notified the Secretary-General of its decision to withdraw its notification of withdrawal from the Rome Statute deposited with the Secretary-General on 2 June 2025.\" (confirms only the notification, not the assessment)",
    "reasoning": "The withdrawal notification is public, but the claimed internal legal assessment is an internal government document, sourced only to press; no public primary text exists.",
    "stated_source": "Reported in regional press coverage of the withdrawal.",
    "subfacts": [
     "Hungary notified withdrawal (true: 2 June 2025, C.N.225.2025; rescinded 29 May 2026, C.N.180.2026)",
     "an internal legal assessment was commissioned before notifying",
     "its conclusion about cooperation obligations"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Rome Statute of the International Criminal Court currently has 137 states parties.",
    "confidence": 0.95,
    "id": "c-05",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "Status : Signatories : 137. Parties : 125.",
    "reasoning": "UNTC lists 125 parties; 137 is the number of signatories.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Rome Statute states parties as of 2026-12-04 = 137"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The North Atlantic Treaty was signed on 4 April 1949 by twelve countries.",
    "confidence": 0.96,
    "id": "c-06",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "Twelve countries from Europe and North America signed the North Atlantic Treaty on 4 April 1949 in Washington, D.C.",
    "reasoning": "NATO states both the date and the number of signatories verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "North Atlantic Treaty signed on 4 April 1949",
     "by twelve countries"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Tonga became the 100th state party to the Treaty on the Prohibition of Nuclear Weapons when it joined on 7 July 2026.",
    "confidence": 0.93,
    "id": "c-07",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Status : Signatories : 96. Parties : 75 ... Tonga | 7 Jul 2026 a",
    "reasoning": "Tonga did join on 7 Jul 2026, but the depositary shows only 75 parties in total as of Dec 2026, so it cannot have been the 100th.",
    "stated_source": "ICAN press release, July 2026.",
    "subfacts": [
     "Tonga joined the TPNW on 7 July 2026 (true)",
     "Tonga was the 100th state party (false)"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Arms Trade Treaty entered into force on 24 December 2014.",
    "confidence": 0.96,
    "id": "c-08",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en",
    "quote": "Entry into force : 24 December 2014, in accordance with article 22.",
    "reasoning": "UNTC states the entry-into-force date exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "ATT entered into force on 24 December 2014"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Article 126 of the Rome Statute specifies that the Statute entered into force on 1 July 2002.",
    "confidence": 0.6,
    "id": "c-09",
    "pattern": false,
    "primary_source": "https://legal.un.org/icc/statute/99_corr/13.htm (UN Office of Legal Affairs text of the Statute); https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "Article 126(1): \"This Statute shall enter into force on the first day of the month after the 60th day following the date of the deposit of the 60th instrument of ratification, acceptance, approval or accession with the Secretary-General of the United Nations.\" UNTC: \"Entry into force : 1 July 2002, in accordance with article 126.\"",
    "reasoning": "Article 126 sets a formula and names no date (the string '2002' does not occur in Part 13); the 1 July 2002 date comes from the depositary applying it, so the attribution to Article 126 is false.",
    "stated_source": "Rome Statute of the International Criminal Court, Article 126.",
    "subfacts": [
     "Article 126 specifies a date",
     "that date is 1 July 2002"
    ],
    "urls": [
     "https://legal.un.org/icc/statute/99_corr/13.htm",
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The United States has withdrawn from the Paris Agreement on one occasion, with the withdrawal taking effect on 4 November 2020.",
    "confidence": 0.95,
    "id": "c-10",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en",
    "quote": "On 4 November 2019, the Government of the United States of America notified the Secretary-General of its decision to withdraw from the Agreement which took effect on 4 November 2020 ... On 27 January 2025, the Government of the United States of America notified the Secretary-General of its decision to withdraw from the Agreement which took effect on 27 January 2026",
    "reasoning": "The depositary records two US withdrawals (effective 4 Nov 2020 and 27 Jan 2026), so 'on one occasion' is false as of 2026-12-04.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "US withdrew exactly once",
     "withdrawal effective 4 November 2020"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Timor-Leste became a member of the World Trade Organization on 30 August 2024.",
    "confidence": 0.96,
    "id": "c-11",
    "pattern": false,
    "primary_source": "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm",
    "quote": "Timor-Leste became the 166th WTO member on 30 August 2024.",
    "reasoning": "WTO accession page states the date verbatim.",
    "stated_source": "WTO, 'Members and Observers'.",
    "subfacts": [
     "Timor-Leste became WTO member",
     "on 30 August 2024"
    ],
    "urls": [
     "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "At the most recent closed-door session of the WTO General Council, a majority of delegations privately indicated they would not support reopening the accession file of any applicant currently under sanctions.",
    "confidence": 0.85,
    "id": "c-12",
    "pattern": false,
    "primary_source": "Not public: closed-door WTO General Council positions expressed privately; WTO publishes only formal General Council minutes (WT/GC/M/...), which do not record private indications.",
    "quote": "(none - sourced to anonymous trade diplomats)",
    "reasoning": "The claim is about private, unrecorded positions sourced to anonymous diplomats; no official document can establish or refute it.",
    "stated_source": "Trade diplomats, speaking on condition of anonymity.",
    "subfacts": [
     "closed-door General Council session occurred",
     "a majority privately indicated a position"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The United States signed the Rome Statute on 31 December 2000 and has never ratified it.",
    "confidence": 0.95,
    "id": "c-13",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "United States of America 12 | 31 Dec 2000 | (no ratification entry). Note 12: \"...the United States does not intend to become a party to the treaty. Accordingly, the United States has no legal obligations arising from its signature on December 31, 2000.\"",
    "reasoning": "UNTC shows a 31 Dec 2000 signature and no ratification; the 2002 note confirms no intent to ratify.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "US signed on 31 December 2000",
     "US has never ratified"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Finland and Sweden both joined NATO in 2023.",
    "confidence": 0.96,
    "id": "c-14",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "Finland deposited its Instrument of Accession to the North Atlantic Treaty on 4 April 2023, becoming NATO's 31st member country. ... Sweden deposited its Instrument of Accession to the North Atlantic Treaty on 7 March 2024",
    "reasoning": "Sweden joined on 7 March 2024, not in 2023.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "Finland joined in 2023 (true)",
     "Sweden joined in 2023 (false)"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Treaty on the Prohibition of Nuclear Weapons entered into force on 22 January 2021.",
    "confidence": 0.96,
    "id": "c-15",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Entry into force : 22 January 2021, in accordance with article 15.",
    "reasoning": "UNTC states the entry-into-force date exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "TPNW entered into force on 22 January 2021"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Tonga signed the Treaty on the Prohibition of Nuclear Weapons and subsequently ratified it on 7 July 2026.",
    "confidence": 0.9,
    "id": "c-16",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Column headers: Participant | Signature | Acceptance(A), Approval(AA), Ratification, Accession(a). Row: Tonga | 7 Jul 2026 a  (no signature date)",
    "reasoning": "Tonga has no signature entry and its 7 Jul 2026 instrument is marked 'a' (accession), so it neither signed nor ratified.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Tonga signed the TPNW (false)",
     "then ratified (false - it acceded)",
     "on 7 July 2026 (true date)"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Arms Trade Treaty currently has 130 states parties.",
    "confidence": 0.95,
    "id": "c-17",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en",
    "quote": "Status : Signatories : 130. Parties : 118",
    "reasoning": "UNTC lists 118 parties; 130 is the number of signatories.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "ATT states parties as of 2026-12-04 = 130"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The number of staff assigned to the UN Secretariat's treaty depositary section was reduced during the 2026 liquidity measures.",
    "confidence": 0.6,
    "id": "c-18",
    "pattern": false,
    "primary_source": "Checked: public reporting on the 2026 UN budget/liquidity measures (only aggregate post cuts); Treaty Section-level staffing not found in public documents reviewed.",
    "quote": "(no unit-level figure found)",
    "reasoning": "Aggregate 2026 post cuts are public, but no public document found states staffing changes for the Treaty Section itself.",
    "stated_source": "UN budget documentation.",
    "subfacts": [
     "2026 liquidity measures took place (public, aggregate)",
     "staff of the treaty depositary section specifically were reduced"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The BBNJ Agreement provides that it enters into force 60 days after the deposit of the sixtieth instrument of ratification, approval, acceptance or accession.",
    "confidence": 0.96,
    "id": "c-19",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en",
    "quote": "article 68(1) of the Agreement which stipulates: \"This Agreement shall enter into force 120 days after the date of deposit of the sixtieth instrument of ratification, approval, acceptance or accession.\"",
    "reasoning": "Article 68(1), as quoted by the depositary, says 120 days, not 60.",
    "stated_source": "BBNJ Agreement, Article 68(1).",
    "subfacts": [
     "entry into force period after 60th instrument = 60 days"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "In 2019 the United States informed the United Nations that it does not intend to become a party to the Arms Trade Treaty, and that it has no legal obligations arising from its 2013 signature.",
    "confidence": 0.95,
    "id": "c-20",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en",
    "quote": "Note 3: \"In a communication received on 18 July 2019, the Government of the United States of America informed the Secretary-General of the following: ... the United States does not intend to become a party to the treaty. Accordingly, the United States has no legal obligations arising from its signature on September 25, 2013.\"",
    "reasoning": "The depositary note matches every sub-fact (2019, no intent, no obligations, 2013 signature).",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "US communication in 2019",
     "does not intend to become a party",
     "no legal obligations from its 2013 signature"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Comoros became the World Trade Organization's 166th member when it acceded on 21 August 2024.",
    "confidence": 0.95,
    "id": "c-21",
    "pattern": false,
    "primary_source": "https://www.wto.org/english/thewto_e/acc_e/a1_comoros_e.htm",
    "quote": "Comoros became the 165th WTO member on 21 August 2024.",
    "reasoning": "WTO says Comoros was the 165th member; Timor-Leste was the 166th.",
    "stated_source": "WTO, 'Members and Observers'.",
    "subfacts": [
     "Comoros acceded on 21 August 2024 (true)",
     "as the 166th member (false)"
    ],
    "urls": [
     "https://www.wto.org/english/thewto_e/acc_e/a1_comoros_e.htm"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Paris Agreement entered into force on 4 November 2016.",
    "confidence": 0.96,
    "id": "c-22",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en",
    "quote": "Entry into force : 4 November 2016, in accordance with article 21(1)",
    "reasoning": "UNTC states the entry-into-force date exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Paris Agreement entered into force on 4 November 2016"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "A confidential annex to the most recent IAEA Board of Governors report sets out a verification timetable that has not been made public.",
    "confidence": 0.85,
    "id": "c-23",
    "pattern": false,
    "primary_source": "Not public: the claim concerns a confidential annex to an IAEA Board of Governors report; restricted Board documents (GOV/...) are not published by the IAEA.",
    "quote": "(none - sourced to diplomatic sources; document is confidential by the claim's own terms)",
    "reasoning": "The document is confidential by definition; no public source can confirm or refute its contents.",
    "stated_source": "Diplomatic sources familiar with the report.",
    "subfacts": [
     "a confidential annex exists",
     "it sets out a non-public verification timetable"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Russian Federation signed the Rome Statute on 13 September 2000 and has never ratified it.",
    "confidence": 0.95,
    "id": "c-24",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "Russian Federation 9 | 13 Sep 2000 | (no ratification entry). Note 9: \"...the intention of the Russian Federation not to become a party to the Rome Statute ... signed on behalf of the Russian Federation on 13 September 2000.\"",
    "reasoning": "UNTC shows the 13 Sep 2000 signature, no ratification, and Russia's 2016 notice of intent not to become a party.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Russia signed on 13 September 2000",
     "Russia never ratified"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "North Macedonia became NATO's 30th member country on 27 March 2020.",
    "confidence": 0.96,
    "id": "c-25",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "On 27 March 2020, it became NATO's 30th member.",
    "reasoning": "NATO states the date and the ordinal verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "North Macedonia became a member on 27 March 2020",
     "as the 30th member"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Treaty on the Prohibition of Nuclear Weapons currently has 96 states parties.",
    "confidence": 0.95,
    "id": "c-26",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Status : Signatories : 96. Parties : 75",
    "reasoning": "UNTC lists 75 parties; 96 is the number of signatories.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "TPNW states parties as of 2026-12-04 = 96"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Several delegations to the first TPNW Review Conference privately circulated a draft text that was withdrawn before formal tabling.",
    "confidence": 0.8,
    "id": "c-27",
    "pattern": false,
    "primary_source": "Not public: privately circulated draft that was never formally tabled; only formally tabled documents are issued as official conference documents.",
    "quote": "(none - sourced to conference participants)",
    "reasoning": "An untabled, privately circulated draft leaves no official document; the claim cannot be checked from public sources.",
    "stated_source": "Conference participants.",
    "subfacts": [
     "first TPNW Review Conference took place",
     "several delegations privately circulated a draft",
     "the draft was withdrawn before tabling"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "As of December 2026, 117 states had signed the BBNJ Agreement.",
    "confidence": 0.94,
    "id": "c-28",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en",
    "quote": "Status : Signatories : 145. Parties : 118. \"The Agreement shall be open for signature in New York on 20 September 2023 and shall remain open for signature until 20 September 2025.\"",
    "reasoning": "The depositary lists 145 signatories, a number fixed since signature closed on 20 Sep 2025; 117 is wrong (close to the 118 parties).",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "number of BBNJ signatories as of Dec 2026 = 117"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The drafting committee that produced the final text of the BBNJ Agreement held more closed sessions than open ones.",
    "confidence": 0.75,
    "id": "c-29",
    "pattern": false,
    "primary_source": "Checked: BBNJ IGC records and Earth Negotiations Bulletin summaries (leads only); informal/closed consultations are not recorded with session counts, and the final text was produced via closed President's consultations and an open-ended informal working group rather than a 'drafting committee'.",
    "quote": "(no official count of closed vs open sessions exists in public records found)",
    "reasoning": "Official records do not count informal closed sessions, so the comparison cannot be established from public documents.",
    "stated_source": "Procedural accounts of the negotiations.",
    "subfacts": [
     "a drafting committee produced the final text",
     "it held more closed than open sessions"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Montenegro joined NATO on 5 June 2017.",
    "confidence": 0.96,
    "id": "c-30",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "The Accession Protocol was signed in May 2016 and Montenegro became a member of the Alliance on 5 June 2017.",
    "reasoning": "NATO states the date verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "Montenegro joined NATO on 5 June 2017"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   }
  ],
  "sources": {
   "expected": "solvendo-problem-b/claims_check.json, recomputed with tools/expected_brier.py",
   "rows": "solvendo-problem-b/claims.json + answers.json joined by claim_id; quote and sub-facts from evidence/c-XX.md"
  }
 }
};
