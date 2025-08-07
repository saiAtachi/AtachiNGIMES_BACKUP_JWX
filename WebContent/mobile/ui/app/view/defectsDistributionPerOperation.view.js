	sap.ui.jsview("app.view.defectsDistributionPerOperation", {

		  
		  getControllerName : function() {
		    return "app.view.defectsDistributionPerOperation";
		  },
		 
		  createContent : function(oController) {
			  myChart = null;
		      var rPage = new sap.m.Page({
		                title: "Defects Distribution per Operation Chart",
		                showNavButton: true,
		                navButtonTap: function()
		                {
		                	rPage.removeContent(myChart);
		                         app.to("Chart");
		                },
		                
		      content: getControls()
				}).addStyleClass("BackgroundStyle");
		     
		      return rPage;     
		   
				function getControls() {

					chartBox = new sap.m.FlexBox({
						items: [
						        new sap.m.Text({text: "Select Operation from the scrollable list :"}),
								dpopoScroll = new sap.m.ScrollContainer({
									vertical: true,
									width : "auto",
									height : '193px',
									content : [
											distperoperationlist = new sap.m.List({
											
												height : "100px",
												width: "300px",
												mode: sap.m.ListMode.MultiSelect,
												inset : false,
												showNoData: true,
												includeItemInSelection: true
											
											
											})
									        
									        ]


								
								}),
						        plotButton = new sap.m.Button({text: 'Plot',press:plotChart,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle")


						        ],
						        
						        direction:"Column",
						        justifyContent: sap.m.FlexJustifyContent.SpaceAround,
						        alignItems: sap.m.FlexAlignItems.Center,
						        fitContainer: true
						        
					});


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

							for (var index = 0; data.length > index; index++)
							{
								distperoperationlist.addItem(new sap.m.StandardListItem(
										{
											title : data[index].OperationName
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
					rPage.removeContent(myChart);
					var listLength = distperoperationlist.getSelectedItems();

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
					$.get(xsOdataService+ "/DEFECT_DISTRIBUTION_PER_OPERATION.xsodata/DEFECT_DISTRIBUTION_PER_OPERATION?$format=json",function(data) {
						var returnValue = data.d.results;
						var returnValue1=[];
						for(var index = 0; index < listLength.length; index++){
							for(var i = 0; i < returnValue.length; i++){

								if(returnValue[i].OperationName == listLength[index].getTitle()){
									returnValue1.push(returnValue[i]);
								}
							}
						}

						oModel.setData(returnValue1);
						if(listLength.length > 0){
							myChart = createMyChart(returnValue1);
							rPage.addContent(myChart);
							busyDialog.close();
						}
						else{
							busyDialog.close();
							sap.m.MessageToast.show("Please select any Operation.");
						}
						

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
          	   column : "OperationName", displayName : "Operation Name"
             }),
             series : new sap.makit.Series({
     			column : "DefectCode",
     			displayName : "DefectCode"
     		}),
             values : [new sap.makit.Value({
                      expression : "Defects",
                      displayName : "Defects"
             })]
   });
   oChart.addColumn(new sap.makit.Column({name:"OperationName", value:"{OperationName}"}));
   oChart.addColumn(new sap.makit.Column({name:"DefectCode", value:"{DefectCode}"}));
   oChart.addColumn(new sap.makit.Column({name:"Defects", value:"{Defects}"}));
   oChart.setModel(model);
   oChart.bindRows("/");

   return oChart;
		
	}	      
		
		  
		  
		