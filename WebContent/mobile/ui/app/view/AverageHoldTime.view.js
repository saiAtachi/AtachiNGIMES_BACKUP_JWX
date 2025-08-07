	sap.ui.jsview("app.view.AverageHoldTime", {

		  
		  getControllerName : function() {
		    return "app.view.AverageHoldTime";
		  },
		  createContent : function(oController) {
			  var busyDialog = new sap.m.BusyDialog();  
			  myChart = null;
		      var rPage = new sap.m.Page({
		                title: "Average Hold Time Chart",
		                showNavButton: true,
		                navButtonTap: function()
		                {
		                         app.to("Chart");
		                },
		      content: getControls()
				}).addStyleClass("BackgroundStyle");
		     
		      return rPage;     
		   
				function getControls() {

					chartBox = new sap.m.FlexBox({
						items: [
						        testLabel = new sap.m.Text({text:"Select Value :"}).addStyleClass("label1"),

						        oHoldTime =new sap.m.Select({
									width : '200px',
									height : '250px',
									items: [
									        new sap.ui.core.ListItem({text: "Seconds"}),
									        new sap.ui.core.ListItem({text: "Minutes"}),
									        new sap.ui.core.ListItem({text: "Hours"}),
									        new sap.ui.core.ListItem({text: "Days"}),
									        new sap.ui.core.ListItem({text: "Weeks"})
									        ]
								
								}),
						        
						     
						        plotButton = new sap.m.Button({text: 'Plot',press:plotChart,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle")


						        ],
						        direction:"Column",
						        justifyContent: sap.m.FlexJustifyContent.SpaceAround,
						        alignItems: sap.m.FlexAlignItems.Center,
						        fitContainer: true
					});



					return chartBox;

				}
				function plotChart(){
					busyDialog.open();
					rPage.removeContent(myChart);
					var selectedTime = null;
					var currentValue = oHoldTime.getSelectedItem().getText();
					if(currentValue=='Seconds'){
			               selectedTime = 1;
			         
			             }else if(currentValue=='Minutes'){
			               selectedTime = 60;
			               
			              }else if(currentValue=='Hours'){
			               selectedTime = 3600;
			               
			              }else if(currentValue=='Days'){
			               selectedTime = 86400;
			              }else if(currentValue=='Weeks'){
			               selectedTime = 604800;
			              }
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

					var oModel = new sap.ui.model.json.JSONModel(); 
					$.get(xsOdataService+ "/AVERAGEHOLDTIME.xsodata/AVGHOLDTIMEParameters(TIMEX="+selectedTime+")/Results?$format=json",function(data) {
						var returnValue = data.d.results;

						oModel.setData(returnValue);

						myChart = createMyChart(returnValue);
						rPage.addContent(myChart);
						busyDialog.close();
					},"json");

				}
		  }
	});
				
	function createMyChart(oModel) 
	{
		var oChart = null;
		var model = new sap.ui.model.json.JSONModel();
		model.setData(oModel);

	 oChart = new sap.makit.Chart({
            width : "100%",
            height: "70%",
            type : sap.makit.ChartType.Column,
            showRangeSelector : false,
    		showTableView : false,
    		showTotalValue : true,
    		lineThickness : 2,
    		valueAxis: new sap.makit.ValueAxis({showPrimaryLine : true}),
    		categoryAxis: new sap.makit.CategoryAxis({displayLastLabel:true}),
            category : new sap.makit.Category({
                     column : "ProductionLine Name",displayName : "ProductionLine Name"
            }),
            values : [new sap.makit.Value({
                     expression : "Avg.HoldTime",
                     displayName : "Avg.HoldTime",
                     format : "rounded2"
            })]
  });
		oChart.addColumn(new sap.makit.Column({name:"ProductionLine Name", value:"{ProductionLineName}"}));
        oChart.addColumn(new sap.makit.Column({name:"Avg.HoldTime", value:"{AVGHoldData}",type:"rounded2"}));
        oChart.setModel(model);
        oChart.bindRows("/");

		return oChart;

	}	     
		  
		