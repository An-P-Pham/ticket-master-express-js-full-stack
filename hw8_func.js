//makes the event array global
var extraInfoEvent;

//save html results
var cachedTableRes;
var cachedInfoRes;
var cachedInfoRes2;
var cachedButtonRes;
var cachedTabsRes;
var favMap = new Map();

function get_lists()
{
    //clear previous view
    document.getElementById('info_title').innerHTML = '';
    document.getElementById('left_side').innerHTML = '';
    document.getElementById('right_side').innerHTML ='';
    document.getElementById('btnArea').innerHTML = '';
    document.getElementById('tabs_area').innerHTML = '';

    document.getElementById("table_res").innerHTML = cachedTableRes;
    document.getElementById("detail_button").removeAttribute("disabled"); //this wouldn't work since we cleared the html results
}

//should be the cached page
function get_details()
{
    document.getElementById("table_res").innerHTML = '';
    document.getElementById("left_side").innerHTML = cachedInfoRes;
    document.getElementById("right_side").innerHTML = cachedInfoRes2;
    document.getElementById("btnArea").innerHTML = cachedButtonRes;
    document.getElementById("tabs_area").innerHTML = cachedTabsRes;
}

function favorited(idNum)
{
    if(document.getElementById(idNum).innerHTML == 'star_border')
    {
        document.getElementById(idNum).innerHTML = 'star';
        document.getElementById(idNum).style.color = 'yellow';
    }
    else
    {
        document.getElementById(idNum).innerHTML = 'star_border';
        document.getElementById(idNum).style.color = '';
    }
    
    //probably add a value somewhere
}

function favorited2(num)
{

    if(document.getElementById('favorite_button_icon').innerHTML == 'star_border')
    {
        document.getElementById('favorite_button_icon').innerHTML = 'star';
        document.getElementById('favorite_button_icon').style.color = 'yellow';
    }
    else
    {
        document.getElementById('favorite_button_icon').innerHTML = 'star_border';
        document.getElementById('favorite_button_icon').style.color = '';
    }
}

function enable_search()
{
    //This is because the 2nd required field already has a value
    document.getElementById("submit_button").removeAttribute("disabled");
    
}

function reset_inputs(){
    //clear the table results
    document.getElementById("table_res").innerHTML = '';
    document.getElementById('info_title').innerHTML = '';
    document.getElementById('left_side').innerHTML = '';
    document.getElementById('right_side').innerHTML ='';
    document.getElementById("tabs_area").innerHTML = '';

    //textfields and selection box cleared
    document.getElementById("keyword_textfield").value = "";
    document.getElementById("distance_textfield").value = "10";
    var sel = document.getElementById('category_selection');
    sel.selectedIndex = 0;

    document.getElementById("location_select").checked = false;
    document.getElementById("here_select").checked = true;
    document.getElementById("from_search_text").value = "";
    document.getElementById("from_search_text").setAttribute("disabled", true);
    document.getElementById("submit_button").setAttribute("disabled", true);
}

function radioSelect(){
    //check if the location button is select (since here is by default)
    var buttonSelect = document.getElementById("location_select");
    if (buttonSelect.checked == true){
        document.getElementById("location_select").checked = true;
        document.getElementById("here_select").checked = false;
        //location selection case: enable the textfield
        document.getElementById("from_search_text").removeAttribute("disabled");
    }else {
        document.getElementById("location_select").checked = false;
        document.getElementById("here_select").checked = true;

        //here is selected: disable the textfield
        document.getElementById("from_search_text").value = "";
        document.getElementById("from_search_text").setAttribute("disabled", true);
    }
}

function noTableResults(){
    //clear
    document.getElementById("table_res").innerHTML = '';
    document.getElementById('info_title').innerHTML = '';
    document.getElementById('left_side').innerHTML = '';
    document.getElementById('right_side').innerHTML ='';

    //no results found
    document.getElementById("table_res").innerHTML += "<p id='empty_res'>No Records has been found</p>"
}

//could always use a global variable
function printMoreInfo(eventNum)
{

    //console.log(eventNum);
    //From Previous Viewe
    cachedTableRes = document.getElementById("table_res").innerHTML;
    document.getElementById("table_res").innerHTML = '';

    /* Button Section */
    //list button
    var buttonHtml = '';
    buttonHtml += '<button id="list_button" class="btn btn-primary" onclick="get_lists()">< Lists </button>';
    //twitter button
    buttonHtml += '<button id="twitter_button" class="btn btn-primary" onclick="twitter_api()">Temp</button>';
    //favorite button
    buttonHtml += '<button id="favorite_button" class="btn btn-primary" style="background-color:white; color:black;" onclick="favorited2()">' +
                '<span class="material-icons" id="favorite_button_icon">star_border</span> </button>';

    document.getElementById('btnArea').innerHTML = buttonHtml;
    cachedButtonRes = buttonHtml;

    /* Tabs Section */
    var tabsHtml = '';
    tabsHtml += '<ul class="nav nav-tabs justify-content-end" id="info_nav_tab" role="tablist">' + 
                '<li class="nav-item"> <a class="nav-link active" href="#">Event</a> </li>' + 
                '<li class="nav-item"> <a class="nav-link" href="#">Artist/Teams</a> </li>' + 
                '<li class="nav-item"> <a class="nav-link" href="#">Venue</a> </li>' + '</ul>';
    document.getElementById('tabs_area').innerHTML = tabsHtml;
    cachedTabsRes = tabsHtml;
    
    var event = extraInfoEvent[eventNum];
    var moreInfoHtml = '';
    var moreInfoHtml2 = '';
    //clean up any previous results
    document.getElementById('info_title').innerHTML = '';
    document.getElementById('left_side').innerHTML = '';
    document.getElementById('right_side').innerHTML ='';


    /* Event Title */
    document.getElementById('info_title').innerHTML += '<h2>' + event.name + '</h2>' + '<br>';

    /* Parsing Info: */
    
    //attrations = artist/teams
    var totalArtists = '';
    var attractArr = event._embedded.attractions;
    if(attractArr && attractArr.length > 0)
    {
        var totalAttract = event._embedded.attractions.length;
         for(var i=0; i< totalAttract; i++)
         {
            if(i+1 < totalAttract)
            {
                totalArtists += '<a href="' +attractArr[i].url + '" target="_blank"> ' + attractArr[i].name + ' | </a>';
            }else
            {
                totalArtists += '<a href="' +attractArr[i].url + '" target="_blank">' + attractArr[i].name + '</a>';
            }
         }
     }
    //local date 
    var localDate = event.dates.start.localDate;
    
     //price info
     var priceInfo = '';
     if(event.priceRanges && event.priceRanges.length > 0)
     {
         priceInfo = event.priceRanges[0].min + ' - ' + event.priceRanges[0].max + ' ' + event.priceRanges[0].currency;
     }

     var ticketStatus = event.dates.status.code;

     var totalGenres = '';
     if(event.classifications && event.classifications.length > 0)
     {
        totalGenres = event.classifications[0].genre.name;
        if(event.classifications[0].segment)
        {
             if(event.classifications[0].segment.name != "Undefined")
             {
                totalGenres += ' | ' + event.classifications[0].segment.name;
             }
        }
        if(event.classifications[0].subGenre)
        {
             if(event.classifications[0].subGenre.name != "Undefined")
             {
                totalGenres += ' | ' + event.classifications[0].subGenre.name;
             }
        }
        if(event.classifications[0].subType)
        {
             if(event.classifications[0].subType.name != "Undefined")
             {
                totalGenres += ' | ' + event.classifications[0].subType.name;
             }
        }
        if(event.classifications[0].type)
        {
             if(event.classifications[0].type.name != "Undefined")
             {
                totalGenres += ' | ' + event.classifications[0].type.name;
             }
        }
     }

    var venue = '';
    if(event._embedded.venues && event._embedded.venues.length > 0)
    {
        venue = event._embedded.venues[0].name;
    }

    moreInfoHtml += 
    '<p class="info_category">Artist/Team(s)</p>'  + '<br>' +
    '<p class="info_category">Venue</p>' + '<br>' +
    '<p class="info_category">Time</p>' + '<br>' +
    '<p class="info_category">Category</p>' + '<br>' +
    '<p class="info_category">Price Ranges</p>' + '<br>' +
    '<p class="info_category">Ticket Status</p>' + '<br>' +
    '<p class="info_category">Buy Ticket At:</p>' + '<br>' +
    '<p class="info_category">Seat Map:</p>' + '<br>';
    document.getElementById('left_side').innerHTML += moreInfoHtml;
    
    //right side image
    moreInfoHtml2 +=  
    '<p>'+ totalArtists +'</p>'  + '<br>' +
    '<p>'+ venue +'</p>' + '<br>' +
    '<p>'+ localDate +'</p>' + '<br>' +
    '<p>'+ totalGenres +'</p>' + '<br>' +
    '<p>' + priceInfo + '</p>' + '<br>' +
    '<p>' + ticketStatus + '</p>' + '<br>' +
    '<p>' + '<a href="' +event.url + '" target="_blank">Ticketmaster</a>' + '</p>' + '<br>' +
    '<p>' + '<a href="' + event.seatmap.staticUrl + '" target="_blank">View Seat Map Here</a>' + '</p>' + '<br>';
    document.getElementById('right_side').innerHTML += moreInfoHtml2;
    cachedInfoRes = moreInfoHtml;
    cachedInfoRes2 = moreInfoHtml2;
    //to allow us to scroll our page where we want it
    //var elmnt = document.getElementById("info_body");
    //elmnt.scrollIntoView();
}

function printTableResult(jsonResponse)
{
    console.log(jsonResponse); //print out json response
    document.getElementById('info_title').innerHTML = '';
    document.getElementById('left_side').innerHTML = '';
    document.getElementById('right_side').innerHTML ='';
    var resHtml = '';



    resHtml += '<br> <button id="detail_button" class="btn btn-primary" onclick="get_details()" disabled>Details ></button>';
    

    resHtml += "<table class='total_res'> <tr class='table_header'>" +
     "<th>#</th>" +
     "<th>Date</th>" +
     "<th>Event</th>" +
     "<th>Category</th>" +
     "<th>Venue Info</th>" +
     "<th>Favorite</th>" +
     "</tr>"; //</table>;
    var totalElements = jsonResponse.page.totalElements;
    //if we have a lot, just display the first 20 results
    if(totalElements > 20)
    {
        totalElements = 20;
    }
    var eventsArr = jsonResponse._embedded.events;
    //events array sorted via custom comparator 
    var sortedEventsArr = eventsArr.sort(function (a, b) {
        var date1 = a.dates.start.localDate;
        var date2 = b.dates.start.localDate;
        if(date1 < date2) {
            return -1;
        }else if(date1 == date2){
            return 0;
        }else{
            return 1;
        }
    });
    //extra info should be based off of sorted events array
    extraInfoEvent = sortedEventsArr;
    for(var i=0; i<totalElements; i++){
        var event = sortedEventsArr[i];
        var eventName = event.name;
        //var dateTime = event.dates.start.localDate + '\n' + event.dates.start.localTime;
        var localDate = event.dates.start.localDate;
        var icon = '';
        if(event.images && event.images.length > 0)
        {
            icon = event.images[0].url; //just get the first image for now
        }
        var genre = '';
        if(event.classifications && event.classifications.length > 0)
        {
            genre = event.classifications[0].genre.name;
        }
        var venue = '';
        if(event._embedded.venues && event._embedded.venues.length > 0)
        {
            venue = event._embedded.venues[0].name;
        }

        resHtml += '<tr>' +
        '<td>' + '<p>'+ String(i+1) +'</p>' + '</td>' +
        '<td>' + localDate + '</td>' +
        '<td>' + '<a href="#info_body" ' + 'id="'+ i + '" onclick="printMoreInfo(this.id)" >' + eventName + '</a>' + '</td>' +
        '<td>' + genre + '</td>' +
        '<td>' + venue + '</td>' + 
        '<td> <span class="material-icons pointer_finger" ' + 'id="star_' + i + '"' + 'onclick="favorited(this.id)"> star_border </span> </td>' + '<tr>';
        //console.log(eventName);
        //console.log(dateTime);
        //console.log(icon);
        //console.log(genre);
        //console.log(venue);

    }

    resHtml += '</table>'
    document.getElementById("table_res").innerHTML += resHtml;
}

//acts as initalize after the whole html is loaded line-by-line
window.onload = function() {

    //submit javascript function
    const myForm = document.getElementById("myForm");
    myForm.addEventListener("submit", (e) => {
        e.preventDefault();
        //AJax to send data to somewhere else
        var keyword = document.getElementById('keyword_textfield').value;
        var dist = document.getElementById('distance_textfield').value;
        var category = document.getElementById('category_selection').value;
        //console.log(keyword);
        //console.log(dist);
        //console.log(category);
        var buttonSelect = document.getElementById("location_select");
        var loc_val = '';
        var buttonVal = '';
        if (buttonSelect.checked == true){
            buttonVal = buttonSelect.value;
            loc_val = document.getElementById("from_search_text").value;
        }else{
            buttonVal = document.getElementById("here_select").value;
        }

        //console.log(loc_val)
        var urlString = 'http://127.0.0.1:5000/info?keyword='+keyword+'&distance='+dist+'&category='+category+'&radio_button_selection='+buttonVal+'&from_search_bar='+loc_val;
        //var urlString = 'https://hw8phaman032697.wl.r.appspot.com/info?keyword='+keyword+'&distance='+dist+'&category='+category+'&radio_button_selection='+buttonVal+'&from_search_bar='+loc_val;
        const infoUrl = new URL(urlString);
        var xmlHttp = new XMLHttpRequest();
        xmlHttp.open("GET", infoUrl, true);
        //xmlHttp.onreadystatechange = parseJson;
        xmlHttp.send(null);
        xmlHttp.onload = function(){
            const jsonResponse = JSON.parse(xmlHttp.responseText);
            var totalRows = jsonResponse.page.totalElements;

            //clear the string so results won't overlap
            document.getElementById("table_res").innerHTML = '';
            if(totalRows == 0) //This was empty
            {
                noTableResults();
            }else{
                printTableResult(jsonResponse);
            }
        };
        //var jsonResponse = xmlHttp.responseText;
        //const jsonObj = JSON.parse(jsonResponse);
        //console.log(jsonResponse);
    });

    //var access_token = "c18ca70027ca38";
    const url = new URL('https://ipinfo.io/json?token=c18ca70027ca38');
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open("GET", url, false); //should be true for asynchronous
    xmlHttp.send(null);
    var jsonResponse = xmlHttp.responseText;
    const jsonObj = JSON.parse(jsonResponse);
    //console.log(jsonObj.loc); //this gets the location only
    document.getElementById("here_select").value = jsonObj.loc;
    //document.getElementById("submit_button").removeAttribute("disabled");

};
