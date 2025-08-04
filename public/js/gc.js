function showDtls(ctgr)
{
	$("#exampleModal").modal('show');
	var htmlstr='';
	if(ctgr=="PRESIDENT")
	{
		$("#memberHead").html('PRESIDENT: Anisha Pandeya');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/ap.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Anisha Pandeya</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">30-08-1984</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (UTS & EA)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">17-07-2007</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">9818192872<br/>anisha@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="SRVP")
	{
		$("#memberHead").html('SR.VICE PRESIDENT: Raman Arora');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/ra.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Raman Arora</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">09-02-1984</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (FOIS)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">30-06-2005</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">8130797632<br/>ramanarora@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="VP")
	{
		$("#memberHead").html('VICE PRESIDENT: Pratibha Sharma');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/ps.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Pratibha Sharma</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">10-06-1973</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">PRINCIPAL PROJECT ENGINEER (MDMS)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">25-05-2001</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">9560886209<br/>pratibha@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="SECT")
	{
		$("#memberHead").html('SECRETARY: Hari Om');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/ho.jpeg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Hari Om</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">22-11-1980</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (AIMS)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">30-05-2005</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">9910171822<br/>hariom@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="JTSECT")
	{
		$("#memberHead").html('JOINT SECRETARY: Mukesh Garhwal');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/mg.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Mukesh Garhwal</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">05-02-1982</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (UTS)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">13-07-2007</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">8130198580<br/>garhwal.mukesh@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="TRES")
	{
		$("#memberHead").html('TREASURER: Mukesh Chaubey');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/mc.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Mukesh Chaubey</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">16-06-1983</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (CMM)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">17-07-2007</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">8130797433<br/>choubey.mukesh@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="JTTRES")
	{
		$("#memberHead").html('JOINT TREASURER: Saurabh Karolia');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/sk.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Saurabh Karolia</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">09-02-1984</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">PRINCIPAL PROJECT ENGINEER (NGeT)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">30-06-2005</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">9560886209</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="EC1")
	{
		$("#memberHead").html('EXECUTIVE MEMBER: Pradeep Rawal');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/pr.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Pradeep Rawal</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">08-03-1985</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (HRMS)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">13-07-2006</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">8130797444<br/>rawal.pradeep@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="EC2")
	{
		$("#memberHead").html('EXECUTIVE MEMBER: Romika Jakhar');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/rj.jpeg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Romika Jakhar</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">02-06-1989</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR NETWORK ENGINEER (CN)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">21-09-2014</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">9971110378<br/>jakhar.romika@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="EC3")
	{
		$("#memberHead").html('EXECUTIVE MEMBER: Meenakshi T.');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/mt.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Meenakshi T.</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">10-04-1976</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (NTES)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">31-08-2004</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">9958846667<br/>t.meenakshi@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
	if(ctgr=="EC4")
	{
		$("#memberHead").html('EXECUTIVE MEMBER: Sabitra Bhattacharya');
		htmlstr='<table class="table"><tr><td><img src="img/cewamembers/sb.jpg" class="img img-responsive img-fluid" /></td><td>';
		htmlstr+='<table class="table table-striped"><tr><td class="td-lbl">Name</td><td class="td-val">Sabitra Bhattacharya</td></tr><tr><td class="td-lbl">Date of Birth</td><td class="td-val">22-03-1977</td></tr><tr><td class="td-lbl">Designation/Project</td><td class="td-val">SENIOR PROJECT ENGINEER (UTS & Kolkata Metro)</td></tr><tr><td class="td-lbl">DOJ (CRIS)</td><td class="td-val">15-06-2005</td></tr><tr><td class="td-lbl">Contact Detail</td><td class="td-val">7044474032<br/>sabitra@cris.org.in</td></tr>';
		htmlstr+='</td></tr></table>';
		$("#memberBody").html(htmlstr);
	}
}