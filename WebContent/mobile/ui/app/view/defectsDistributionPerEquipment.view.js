	sap.ui.jsview("app.view.defectsDistributionPerEquipment", {

		  
		  getControllerName : function() {
		    return "app.view.defectsDistributionPerEquipment";
		  },
			createContent : function(oController) {
				myChart = null;
				var demoPage = new sap.m.Page({
					showNavButton: true,
					footer: oFooter,
					title:"Defects Distribution per Equipment Chart",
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
						        new sap.m.Text({text: "Select Equipment from the scrollable list :"}),
								asoScroll =new sap.m.ScrollContainer({
									vertical: true,
									width : "auto",
									height : '193px',
									content : [
											distequipmentlist = new sap.m.List({
											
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
					viewData.EntityName = "Equipment";
					viewData.Projection = {
							EquipmentName : true
					};
					viewData.OrderBy = [ {ColumnName : "EquipmentName",Desc:false}];

					$.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
						success : function(data) {

							for (var index = 0; data.length > index; index++)
							{
								distequipmentlist.addItem(new sap.m.StandardListItem(
										{
											title : data[index].EquipmentName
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
					demoPage.removeContent(myChart);
					var listLength = distequipmentlist.getSelectedItems();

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
					$.get(xsOdataService+"/DEFECT_DISTRIBUTION_PER_EQUIPMENT.xsodata/DEFECT_DISTRIBUTION_PER_EQUIPMENT?$format=json",function(data) {
						var returnValue = data.d.results;
						var returnValue1=[];
						for(var index = 0; index < listLength.length; index++){
							for(var i = 0; i < returnValue.length; i++){

								if(returnValue[i].EquipmentName == listLength[index].getTitle()){
									returnValue1.push(returnValue[i]);
								}
							}
						}

						oModel.setData(returnValue1);
						if(listLength.length > 0){
							myChart = createMyChart(returnValue1);
							demoPage.addContent(myChart);
							busyDialog.close();
						}
						else{
							busyDialog.close();
							sap.m.MessageToast.show("Please select any Equipment.");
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
              	   column : "EquipmentName", displayName : "Equipment Name"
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
       oChart.addColumn(new sap.makit.Column({name:"EquipmentName", value:"{EquipmentName}"}));
       oChart.addColumn(new sap.makit.Column({name:"DefectCode", value:"{DefectCode}"}));
       oChart.addColumn(new sap.makit.Column({name:"Defects", value:"{Defects}"}));
       oChart.setModel(model);
       oChart.bindRows("/");

       return oChart;

		}