var attributeName=null;
var upperLimit=null;
var lowerLimit=null;
sap.ui.jsview("app.view.StatisticalProcessControl", {


	getControllerName : function() {
		return "app.view.StatisticalProcessControl";
	},
	createContent : function(oController) {
		lineChart = null;
		var statarr = [];
		statPage = new sap.m.Page({
			title: "Statistical Process Control Chart",
			showNavButton: true,
			width:"500px",
			navButtonTap: function()
			{
				statPage.removeContent(myChart);
				app.to("Chart");
			},
			content: getControls()
		}).addStyleClass("BackgroundStyle");

		return statPage;     

		function getControls() {

			chartBox = new sap.m.FlexBox({
				items: [
				        testLabel = new sap.m.Text({text:"Select Value :"}).addStyleClass("label1"),

				        oDCSData =new sap.m.Select({
				        	width : '200px',
				        	height : '250px',


				        }),


				        plotButton = new sap.m.Button({text: 'Plot',press:plotChart,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle")


				        ],
				        direction:"Column",
				        justifyContent: sap.m.FlexJustifyContent.SpaceAround,
				        alignItems: sap.m.FlexAlignItems.Center,
				        fitContainer: true
			});


			dcsNameComboTemplate = new sap.ui.core.ListItem(
					{text: "{dcsModel>DcsName}"});

			var dcsModel = new sap.ui.model.json.JSONModel();
			var viewData = {};
			viewData.EntityName = "DataCollectionSet";
			viewData.Projection = {
					DcsName : true
			};
			viewData.OrderBy = [ {ColumnName : "DcsName",Desc:false}];

			$
			.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				success : function(data) {

					dcsModel.setData({
						dcsRows : data
					});
					sap.ui.getCore().setModel(dcsModel,"dcsModel");

					oDCSData
					.bindItems(
							"dcsModel>/dcsRows",
							dcsNameComboTemplate);

				}});
			return chartBox;

		}
		function plotChart(){
			sap.m.MessageToast.show("Please use this application in Landscape mode.");
			for(var i = 0; i < statarr.length ; i++){
				statPage.removeContent(statarr[i]);
			}
			
			var selectedDCS = oDCSData.getSelectedItem().getText();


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


			$.get(xsOdataService+ "/SPCDCSNAME.xsodata/DCSNAMEParameters(DCSNAME='"+selectedDCS+"')/Results?$format=json",function(data1) {
				returnValue1 = data1;

				for(var index=0;data1.d.results.length>index;index++)
				{
					attributeName=data1.d.results[index].AttributeName;
					upperLimit=data1.d.results[index].UpperLimit;
					lowerLimit=data1.d.results[index].LowerLimit;
					createMyChart(selectedDCS,attributeName,upperLimit,lowerLimit);
					statarr[statarr.length] = lineChart;
					statPage.addContent(lineChart);
				}

			},"json");




		}


		function createMyChart(selectedDCS,attributeName,upperLimit,lowerLimit) 
		{

			var oModel = new sap.ui.model.json.JSONModel();
			var viewData = {};
			viewData.EntityName = selectedDCS;
			viewData.Cmd = "GET_ALL";

			$
			.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				success : function(
						data) {

					for(var index=0;data.length>index;index++)
					{
						data[index]["Upper_Limit"]=upperLimit;
						data[index]["Lower_Limit"]=lowerLimit;
					}
					oModel.setData({businessData:data});
					console.log("data",data);

				}
			});

			lineChart = new sap.makit.CombinationChart({
				width : "100%",
				height : "80%",
				legendPosition : sap.makit.LegendPosition.Right,
				categoryAxis: new sap.makit.CategoryAxis({displayAll:true}),
				categoryRegions : 
					new sap.makit.Category({
						column : "Serial",
						displayName : "Serial"
					}),

					legendPosition: sap.makit.LegendPosition.Top,
					showRangeSelector: false,
					showTableValue: false,
			});
			

			var layer1 = new sap.makit.Layer({
				type : sap.makit.ChartType.Line,
				values : new sap.makit.Value({
					expression : "attributeName",
					displayName : attributeName
				}),
				lineThickness:2
			});

			var layer2 = new sap.makit.Layer({
				type : sap.makit.ChartType.Line,
				values : new sap.makit.Value({
					expression : "Lower_Limit",
					displayName : "Lower_Limit"
				}),
			});

			var layer3 = new sap.makit.Layer({
				type : sap.makit.ChartType.Line,
				values : new sap.makit.Value({
					expression : "Upper_Limit",
					displayName : "Upper_Limit"
				}),
			});



			layer1.addColumn(new sap.makit.Column({name:"Serial", value:"{SerialNumber}"}));
			layer1.addColumn(new sap.makit.Column({name:"attributeName", value:"{"+attributeName+"}"}));

			layer2.addColumn(new sap.makit.Column({name:"Serial", value:"{SerialNumber}"}));
			layer2.addColumn(new sap.makit.Column({name:"Lower_Limit", value:"{Lower_Limit}"}));

			layer3.addColumn(new sap.makit.Column({name:"Serial", value:"{SerialNumber}"}));
			layer3.addColumn(new sap.makit.Column({name:"Upper_Limit", value:"{Upper_Limit}"}));

			layer1.setModel(oModel);
			layer2.setModel(oModel);
			layer3.setModel(oModel);

			layer1.bindRows("/businessData");
			layer2.bindRows("/businessData");
			layer3.bindRows("/businessData");

			lineChart.addLayer(layer1);
			lineChart.addLayer(layer2);
			lineChart.addLayer(layer3);

			return lineChart;
		
		}	

	}

});





