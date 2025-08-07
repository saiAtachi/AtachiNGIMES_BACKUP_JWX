sap.ui.jsview("app.view.defectsOperator", {


	getControllerName : function() {
		return "app.view.defectsOperator";
	},
	createContent : function(oController) {
		
		    
		 

	     //  var busyDialog = new sap.m.BusyDialog();  
	         // busyDialog.open();  
	        //  busyDialog.close();   
		
		var chartBox=null;
		var myChart = null;	var oChart = null;
		var defectsOperatorPage = new sap.m.Page({
			showNavButton: true,
			footer: oFooter,
			title:"Defects Per Operator Chart",
			navButtonTap: function()
			{
				defectsOperatorPage.removeContent(myChart);
				delete myChart; 
				delete oChart; 
				app.to("Chart");
			},
			 content: getControls()
		}).addStyleClass("BackgroundStyle");
		

		
		

		return defectsOperatorPage;



		function getControls() {

			chartBox = new sap.m.VBox({
				items: [
				       
				        new sap.m.Text({text: "Select Operator from the scrollable list :"}),
				        oScrollde = new sap.m.ScrollContainer({
				        	vertical: true,
				        	width : "auto",
				        	height : '193px',
				        	content : [
				        	           operationlist = new sap.m.List({

				        	        	   height : "100px",
				        	        	   width: "300px",
				        	        	   mode: sap.m.ListMode.MultiSelect,
				        	        	   inset : false,
				        	        	   showNoData: true,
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
						operationlist.addItem(new sap.m.StandardListItem({title :data[index].UserId
								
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
		    busyDialog.open();  
		//	plotButton.setBusy(true);

			defectsOperatorPage.removeContent(myChart);
			var listLength = operationlist.getSelectedItems();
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
				if(listLength.length > 0){
					myChart = createMyChart(returnValue1);
			
					defectsOperatorPage.addContent(myChart);
					busyDialog.close();
				}
				else{
					busyDialog.close();
					sap.m.MessageToast.show("Please select any operator.");
				}
				

			},"json");

		}

	}

});

function createMyChart(oModel) 
{
	//var oChart = null;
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
			column : "Employee",
			displayName : "Employee"
		}),
		values : [new sap.makit.Value({
			expression : "Defects",
			displayName : "Defects"
		})]

	});
	oChart.addColumn(new sap.makit.Column({name:"Employee", value:"{EmployeeName}"}));
	oChart.addColumn(new sap.makit.Column({name:"Defects", value:"{Defects}"}));

	var row = new sap.makit.Row();
	row.addCell(new sap.makit.Column({name:"Employee", value:"{EmployeeName}"}));
	row.addCell(new sap.makit.Column({name:"Defects", value:"{Defects}"}));


	oChart.setModel(model);
	oChart.bindRows("/");

	return oChart;

}		