sap.ui.jsview("app.view.TestChartDemo", {

	getControllerName: function() {
		return "app.view.TestChartDemo";
	},

	createContent : function(oController) {
		myChart = null;
		var demoPage = new sap.m.Page({
			showNavButton: true,
			footer: oFooter,
			title:"Testing Chart",
			navButtonTap: function()
			{
				app.to("screenSelection");
			},
			content: getControls()
		}).addStyleClass("BackgroundStyle");

		return demoPage;



		function getControls() {

			chartBox = new sap.m.FlexBox({
				items: [
					oScroll =new sap.m.ScrollContainer({
						vertical: true,
						width : '200px',
						height : '250px',
						content : [
								oListBox1 = new sap.m.List({
								
									height : "150px",
									width: "200px",
									mode: sap.m.ListMode.MultiSelect,
									headerText : "Select Operator",
									//growing : true,
									inset : false,
									//growingThreshold : 5,
									showNoData: true,
									//scrollToLoad: false,
									//growingScrollToLoad : true,
									includeItemInSelection: true
								
								
								})
						        
						        ]


					
					}),
	


				        plotButton = new sap.m.Button({text: 'Plot',press:plotChart,type:sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle")
				        ],
				        direction:"Column",
				        justifyContent: sap.m.FlexJustifyContent.SpaceAround,
				        alignItems: sap.m.FlexAlignItems.Center,
				        fitContainer: true
			});

			var viewData = {};
			viewData.EntityName = "ApplicationUser";
			viewData.Projection = {
					UserId : true
			};
			viewData.OrderBy = [ {ColumnName : "UserId",Desc:false}];

			$.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				success : function(data) {

					for (var index = 0; data.length > index; index++)
					{
						oListBox1.addItem(new sap.m.StandardListItem(
								{
									title : data[index].UserId
								}));

					}
				},
				error : function(response) {
					console.log("Request Failed==>",response);

				}

			});


			return chartBox;

		}

		function plotChart(){

			demoPage.removeContent(myChart);
			var listLength = oListBox1.getSelectedItems();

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
			$.get(xsOdataService+ "/OperatorDefects.xsodata/OPERATORDEFECTS?$format=json",function(data) {
				var returnValue = data.d.results;
				var returnValue1=[];
				for(var index = 0; index < listLength.length; index++){
					for(var i = 0; i < returnValue.length; i++){

						if(returnValue[i].EmployeeName == listLength[index].getTitle()){
							returnValue1.push(returnValue[i]);
						}
					}
				}

				oModel.setData(returnValue1);

				myChart = createMyChart(returnValue1);
				demoPage.addContent(myChart);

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
		height: "79%",
		type : sap.makit.ChartType.Column,
		showRangeSelector : false,
		showTotalValue : true,
		valueAxis: new sap.makit.ValueAxis({}),
		categoryAxis: new sap.makit.CategoryAxis({}),
		category : new sap.makit.Category({
			column : "Employee"
		}),
		series : new sap.makit.Series({ 
			column : "Defects" }),

			values : [new sap.makit.Value({
				expression : "Defects",
				format : "number"
			})]
	});
	oChart.addColumn(new sap.makit.Column({name:"Employee", value:"{EmployeeName}"}));
	oChart.addColumn(new sap.makit.Column({name:"Defects", value:"{Defects}",type:"number"}));
	oChart.setModel(model);
	oChart.bindRows("/");

	return oChart;

}