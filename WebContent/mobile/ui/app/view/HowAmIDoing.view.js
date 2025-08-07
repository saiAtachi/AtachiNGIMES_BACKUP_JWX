sap.ui.jsview("app.view.HowAmIDoing", {


	getControllerName : function() {
		return "app.view.HowAmIDoing";
	},

	createContent : function(oController) {
		myChart = null;
		var selectedTime = "";
		var demoPage = new sap.m.Page({
			showNavButton: true,
			footer: oFooter,
			title:"How Am I Doing Chart",
			navButtonTap: function()
			{
				demoPage.removeContent(myChart);
				app.to("Chart");
			},
			content: getControls()
		}).addStyleClass("BackgroundStyle");

		return demoPage;



		function getControls() {

			chartBox = new sap.m.FlexBox({
				items: [
				        new sap.m.Text({text: "Select Operation from the list :"}),
				        oScrollohmid = new sap.m.Select({
				        	width : '200px',

				        }),


				        plotButton = new sap.m.Button({text: 'Plot',press:plotChart,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle")


				        ],
				        direction:"Column",
				        justifyContent: sap.m.FlexJustifyContent.SpaceAround,
				        alignItems: sap.m.FlexAlignItems.Center,
				        fitContainer: true
			});
			optNameComboTemplate = new sap.ui.core.ListItem(
					{text: "{OptModel>OperationName}"});
			var OptModel = new sap.ui.model.json.JSONModel();
			var viewData = {};
			viewData.EntityName = "Operation";
			viewData.Projection = {
					OperationName : true
			};
			viewData.OrderBy = [ {ColumnName : "OperationName",Desc:false}];

			$.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				success : function(data) {
					OptModel.setData({
						dcsRows : data
					});

					sap.ui.getCore().setModel(OptModel,"OptModel");
					oScrollohmid
					.bindItems(
							"OptModel>/dcsRows",
							optNameComboTemplate);
				},
				error : function(response) {
					console.log("Request Failed==>",response);

				}

			});


			return chartBox;

		}

		function plotChart(){
			busyDialog.open();
			demoPage.removeContent(myChart);
			var selectedTime = oScrollohmid.getSelectedItem().getText();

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
			$.get(xsOdataService+ "/WIPHAIDOING.xsodata/WIPHAIDOINGParameters(OPERATION='"+selectedTime+"')/Results?$format=json",function(data) {
				var returnValue = data.d.results;


				oModel.setData(returnValue);

				myChart = createMyChart(returnValue);
				demoPage.addContent(myChart);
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
			column : "Employee",displayName : "Employee"
		}),
		values : [new sap.makit.Value({
			expression : "UnitCount",
			displayName : "UnitCount"
		})]
	});
	oChart.addColumn(new sap.makit.Column({name:"Employee", value:"{EmployeeId}"}));
	oChart.addColumn(new sap.makit.Column({name:"UnitCount", value:"{UnitCount}"}));
	oChart.setModel(model);
	oChart.bindRows("/");

	return oChart;

}	      

