


var returnedID="The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;   
var slctdId = null;

sap.ui.jsview("problem.ReportProblemMenu", {

	/**
	 * Specifies the Controller belonging to this View. In the case that it is
	 * not implemented, or that "null" is returned, this View does not have a
	 * Controller.
	 * 
	 * @memberOf reportproblem.login
	 */
	getControllerName : function() {
		return "problem.ReportProblemMenu";
	},

	/**
	 * Is initially called once after the Controller has been instantiated. It
	 * is the place where the UI is constructed. Since the Controller is given
	 * to this method, its event handlers can be attached right away.
	 * 
	 * @memberOf reportproblem.login
	 */
	createContent : function(oController) {
		
		console.log('Screen: ReportProblemMenu.view.js');
		var problemLayout = new sap.ui.commons.layout.MatrixLayout({
			
			layoutFixed : true,
			width : '1000px',
			columns : 3,
			widths : ['100px','700px','100px']
		});
		
		
		
		var menuLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '600px',
			columns : 3,
			widths : ['185px','235px','185px']
		});
		
		/*var menuCell = new sap.ui.commons.layout.MatrixLayoutCell();
		menuCell.setColSpan(4);
		menuCell.addContent(ServerResponse);*/
		
		
		var menuPanel = new sap.ui.commons.Panel();
		menuPanel.setTitle(new sap.ui.core.Title({
			text : "Report Problem Menu",
			
		}));
		menuPanel.setHeight("500px");
		menuPanel.setWidth("700px");
		menuPanel.addContent(menuLayout);
		
		
		
		var menuCell = new sap.ui.commons.layout.MatrixLayoutCell();
		menuCell.setVAlign(sap.ui.commons.layout.VAlign.Middle);
		menuCell.setHAlign(sap.ui.commons.layout.HAlign.Middle);
		menuCell.addContent(menuPanel);
		
		
		

		reportProbButton = new sap.ui.commons.Button({
			text : "Report Problem",
			style : sap.ui.commons.ButtonStyle.Accept,
			width : '233px',
			press : function(){
				
				var problemView = sap.ui.view({
					
					viewName : "problem.problem",
					type : sap.ui.core.mvc.ViewType.JS
				});
				oApplicationHeader.setDisplayLogoff(false);
				oApplicationHeader.setUserName("Mr. "+sessionUserId);
				oApplicationHeader.setLogoSrc("images/NGIMES_2.png");
				homePanel.removeAllContent();
				homePanel.addContent(problemView);
			}

		});

		trackProbButton = new sap.ui.commons.Button({
			text : "Track Problem",
			style : sap.ui.commons.ButtonStyle.Accept,
			width : '233px',
			press : function(){
				
				var trackView = sap.ui.view({
					
					viewName : "problem.Home",
					type : sap.ui.core.mvc.ViewType.JS
				});
				oApplicationHeader.setDisplayLogoff(false);
				oApplicationHeader.setUserName("Mr. "+sessionUserId);
				oApplicationHeader.setLogoSrc("images/NGIMES_2.png");
				homePanel.removeAllContent();
				homePanel.addContent(trackView);
			}

		});
		
		logOutButton = new sap.ui.commons.Button({
			text : "Log Off",
			style : sap.ui.commons.ButtonStyle.Accept,
			width : '233px',
			press : function(){
				
				logoutAndRefresh();
				/*var trackView = sap.ui.view({
					
					viewName : "problem.Home",
					type : sap.ui.core.mvc.ViewType.JS
				});
				oApplicationHeader.setDisplayLogoff(true);
				oApplicationHeader.setUserName("Mr. "+sessionUserId);
				oApplicationHeader.setLogoSrc("images/NGIMES_2.png");
				homePanel.removeAllContent();
				homePanel.addContent(trackView);*/
			}

		});

		menuLayout.createRow("","","");
		menuLayout.createRow("",reportProbButton,"");
		menuLayout.createRow("",trackProbButton,"");
		menuLayout.createRow("",logOutButton,"");
		
		
		problemLayout.createRow(" ");
		problemLayout.createRow("",menuCell,"");
		/*problemLayout.createRow(reportProbButton);
		problemLayout.createRow(trackProbButton);*/
		return problemLayout;

		
		// All variables declaration -- begin


	}
	
});
function logoutAndRefresh(){		    
    

	var createJSONData = {};
	console.log("sessionId-",sessionId);

	createJSONData.EntityName = "LoginSessionDetails";
	createJSONData.KeyData = {
			SessionId : sessionId
		
	};
	createJSONData.schemaName = schemaPackName;
	createJSONData.cdsName = cdsName;
	$
	.ajax({
		type : "POST",
		url : "/"+schemaPackName+"/xsds/login/LogoutService.xsjs",

		contentType : "application/json",
		data : JSON
				.stringify(createJSONData),
		dataType : "json",

		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
			console.log("Result==>",
					response);
			    sessionId   = '';
			    sessionUserId  = '';
			//oEvent.getSource().destroy();
	        sap.ui.getCore().applyChanges();
	        document.location.reload(true);			
		}
	});
}


