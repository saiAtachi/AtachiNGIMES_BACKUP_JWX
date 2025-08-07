	sap.ui.jsview("app.view.WorkInProgress", {

		  
		  getControllerName : function() {
		    return "app.view.WorkInProgress";
		  },
		  createContent : function(oController) {
		  
		      var rPage = new sap.m.Page({
		    	  		width : "100%",
		                title: "Work In Progress Chart",
		                showNavButton: true,
		                navButtonTap: function()
		                {
		                	rPage.removeContent(myChart);
		                         app.to("Chart");
		                }});
		      
		      var protocol = '';
		      var parts = (document.URL.substring()).split("://");
		      if (parts.length == 2) {
		        protocol = parts[0] + "://";
		        rest = parts[1].split("/");
		      } else {
		        protocol = "";
		        rest = parts[0].split("/");
		      }
		                        
		      xsOdataService = protocol + rest[0]
		      + "/AtachiNGIMES";
		 var returnValue = null;   
		 var oModel = new sap.ui.model.json.JSONModel();  
		 $.get(xsOdataService+"/RUNTIMEUNITSTATUS.xsodata/RUNTIMEUNITSTATUS?$format=json",function(data) {
		     returnValue = data.d.results;
		     
		     oModel.setData(returnValue);
		     var myChart = oController.createMyChart(returnValue);

		     rPage.addContent(myChart);
		   },"json");

		      
		      return rPage;     


		}
		 
		});