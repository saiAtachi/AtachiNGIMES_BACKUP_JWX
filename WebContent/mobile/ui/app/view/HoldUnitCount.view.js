	sap.ui.jsview("app.view.HoldUnitCount", {

		  
		  getControllerName : function() {
		    return "app.view.HoldUnitCount";
		  },
		  createContent : function(oController) {
		   
		      var rPage = new sap.m.Page({
		                title: "Hold Unit Count Chart",
		                showNavButton: true,
		                navButtonTap: function()
		                {
		                	rPage.removeContent(myChart);
		                         app.to("Chart");
		                }});
		      
		      var selectedTime = 1;
		      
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
		 $.get(xsOdataService+ "/AVERAGEHOLDTIME.xsodata/AVGHOLDTIMEParameters(TIMEX="+selectedTime+")/Results?$format=json",function(data) {
		     returnValue = data.d.results;
		     
		     oModel.setData(returnValue);
		     var myChart = oController.createMyChart(returnValue);

		     rPage.addContent(myChart);
		   },"json");

		      
		      return rPage;     


		}
		 
		});