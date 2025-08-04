
function openPage(page)
{
	switch(page)
	{
		case 'Agenda':
			window.location.href="Concerns.html";
			break;
		case 'Members_Welfare':
			window.location.href="Members_Welfare.html";
			break;
		case 'Roadmap':
			window.location.href="Roadmap.html";
			break;
	}
}
$(document).ready(function(){
  $('[data-toggle="popover"]').popover();
});

function showCovidDiv()
{
   $("#covidModal").modal('show');
}