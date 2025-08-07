	sap.ui.jsview("com.atachi.base.designer.part.part_explore", {
				getControllerName : function() {
				return "com.atachi.base.designer.part.part_explore";
				},createContent : function(oController) {
				
				var trxModel      = new sap.ui.model.json.JSONModel();
				var partModel     = new sap.ui.model.json.JSONModel();
				var partDataTable = new sap.ui.table.DataTable({
					visibleRowCount : 5,
					selectionMode   : sap.ui.table.SelectionMode.Single
				});
				partDataTable.setWidth("680px");
				
				var partMapCols		= null;
				var modelTrxCols	= null;
				var oSearch		    = null;
				var searchLabel     = new sap.ui.commons.Label({text : "Search By Part Name:",});
				
				oSearch = new sap.ui.commons.SearchField({
						enableListSuggest : false,
						enableClear       : true,
						startSuggestion   : 0,
						search : function(oEvent) {
							var filterValue = oEvent.getParameter("query");
							if (filterValue != "") {
								loadAppUserDataFilter(filterValue+"%");
							}else{
								loadAppUserData();
							}
					
						},suggest : function(oEvent) {
							var filterValue = oEvent.getParameter("value");
							if (filterValue != "") {
								loadAppUserDataFilter(filterValue+"%");
							}else{
								loadAppUserData();
							}
						}
				 });
				
				var oAttributeMapData        = {};
				oAttributeMapData.EntityName = "AttributeMap";
				oAttributeMapData.Condition  = [{
					ColumnName : "ObjectType",
					Value      : "ModelTransaction"
				 }];
				
				oAttributeMapData.schemaName = schemaPackName;
				oAttributeMapData.cdsName    = cdsName;
				
				$.ajax({
						type       : "POST",
						url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
						contentType: "application/json",
						data       : JSON.stringify(oAttributeMapData),
						dataType   : "json",
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
						complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
						success    : function(data) {
			
							modelTrxCols =data;
							for (var index = 0; modelTrxCols.length > index; index++) {
								if (modelTrxCols[index].UserAttribute == null || modelTrxCols[index].UserAttribute == "") {
									modelTrxCols[index].UserAttribute = modelTrxCols[index].ApplicationAttribute;
								 }
							 }
							trxData = {};
							trxModel.setData({
								trxRows : trxData,
								trxCols : modelTrxCols
							});
			
							trxTable.setModel(trxModel);
							trxTable.bindAggregation("columns","/trxCols",function(sId, oContext) {
								var textTF = new sap.ui.commons.TextField();
								textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
								return new sap.ui.table.Column(sId,{
									label : "{UserAttribute}",
									template : textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
								});
							});
							trxTable.bindRows("/trxRows");
						},error : function(response) {
							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								ServerResponse.setText(JSON.stringify(response.responseText));
							else
								ServerResponse.setText("Invalid Service Name");
						},
				 });
				
				// this function is use to attach data into part data table.
				partDataTable.attachRowSelect(function(event) {
						var selectedRow  = event.getParameter("rowContext");
						var partKeyParam = partModel.getProperty("PartName", selectedRow)+"__"+partModel.getProperty("PartRevision", selectedRow);
						var viewModelTransactionData         = {};
						viewModelTransactionData.EntityName  = "ModelTransaction";
						viewModelTransactionData.Condition   = [{
							ColumnName : "EntityKey",
							Value      : partKeyParam
						}];
						viewModelTransactionData.OrderBy     = [{
							ColumnName : "TransactionTime",
							Desc       : true
						}];
						viewModelTransactionData.TimeZone    = [{
							ColumnName :"TransactionTime"
						}];
						viewModelTransactionData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
						
						viewModelTransactionData.schemaName = schemaPackName;
						viewModelTransactionData.cdsName    = cdsName;
						
						$.ajax({
								type        : "POST",
								url         : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType : "application/json",
								data        : JSON.stringify(viewModelTransactionData),
								dataType    : "json",
								beforeSend  : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete    : function(data) {sap.ui.core.BusyIndicator.hide();},
								success     : function(trxData) {
									
									trxModel.setData({
										trxRows : trxData,
										trxCols : modelTrxCols
									});
									console.log('trxModel-'+ trxModel.getJSON());
									trxTable.setModel(trxModel);
									trxTable.bindRows("/trxRows");
							
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								},
						  });
				  });	
					
				// this view is use to load column names
				var viewAttributeMapData        = {};
				viewAttributeMapData.EntityName = "AttributeMap";
				viewAttributeMapData.Condition  = [{
					ColumnName : "ObjectType",
					Value      : "Part"
				}];
				
				viewAttributeMapData.schemaName = schemaPackName;
				viewAttributeMapData.cdsName    = cdsName;
				
				$.ajax({
						type       : "POST",
						url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
						contentType: "application/json",
						data       : JSON.stringify(viewAttributeMapData),
						dataType   : "json",
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
						complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
						success    : function(data) {
							partMapCols=data;
							console.log(partMapCols.length);
							if (partMapCols.length > 5) {
								partDataTable.setWidth(170* partMapCols.length+ "px");
							}else{
								partDataTable.setWidth("680px");
							}
							for (var index = 0; partMapCols.length > index; index++) {
								if (partMapCols[index].UserAttribute == null || partMapCols[index].UserAttribute == "") {
									partMapCols[index].UserAttribute = partMapCols[index].ApplicationAttribute;
								}
							}
							
							var viewData        = {};
							viewData.EntityName = "Part";
							viewData.Condition  = {};
							viewData.Projection = {
								PartName        : true,
								PartRevision    : true,
								PartDescription : true,
								ExpirationDate  : true,
								UOM             : true,
								DefaultRouteId  : true,
								PartType        : true,
								SpecificationName:{
								  SpecificationName:true
								},
								AttributeSetColumn:ATTR_SET_PROJECTION
							};
							viewData.OrderBy = [{
								ColumnName : "PartName",
								Desc:false
							}];
							
							viewData.schemaName = schemaPackName;
							viewData.cdsName    = cdsName;
							
							$.ajax({
									type        : "POST",
									url         : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data        : JSON.stringify(viewData),
									dataType    : "json",
									beforeSend  : function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete    : function(data) {sap.ui.core.BusyIndicator.hide();},
									success     : function(data) {
											partModel.setData({
												partMapCols : partMapCols,
												partRows : data
											});
											console.log("ApplicationUser===>", partMapCols,data);
											partDataTable.setModel(partModel);
											partDataTable.bindAggregation("columns","/partMapCols",function(sId,oContext) {
												var textTF = new sap.ui.commons.TextField();
												var sColumnId = oContext.getProperty("ApplicationAttribute");
												return new sap.ui.table.Column(sId,{
													label          : "{UserAttribute}",
													template       : textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
													sortProperty   : sColumnId,
													filterProperty : sColumnId
												});
							                });
											partDataTable.bindRows("/partRows");
		
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									},
							   });
						  },error : function(response) {
							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								ServerResponse.setText(JSON.stringify(response.responseText));
							else
								ServerResponse.setText("Invalid Service Name");
						},
				  });
				
				
				function loadAppUserData() {
						var viewData        = {};
						viewData.EntityName = "Part";
						viewData.Condition  = {};
						viewData.Projection = {
							PartName       :true,
							PartRevision   :true,
							PartDescription:true,
							ExpirationDate :true,
							UOM            :true,
							DefaultRouteId :true,
							PartType       :true,
							SpecificationName:{
								SpecificationName:true
							},
							AttributeSetColumn:ATTR_SET_PROJECTION
						};
						viewData.OrderBy = [{
							ColumnName : "PartName",
							Desc:false
						}];
						viewData.schemaName = schemaPackName;
						viewData.cdsName    = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(viewData),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									partModel.setData({
										partMapCols : partMapCols,
										partRows : data
									});
				
									partDataTable.setModel(partModel);
									partDataTable.bindRows("/partRows");
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								},
						 });
				  }
				
				function loadAppUserDataFilter(filterValue) {
						var viewFilterData        = {};
						viewFilterData.EntityName = "Part";
						viewFilterData.Condition  = [{
							ColumnName :"PartName",
							Value      : filterValue,
							ConType    :"like"
						}];
						viewFilterData.Projection = {
								PartName       :true,
								PartRevision   :true,
								PartDescription:true,
								ExpirationDate :true,
								UOM            :true,
								DefaultRouteId :true,
								PartType       :true,
								SpecificationName:{
									SpecificationName:true
								},
						       AttributeSetColumn:ATTR_SET_PROJECTION
						};
						viewFilterData.schemaName = schemaPackName;
						viewFilterData.cdsName    = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(viewFilterData),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									partModel.setData({
										partMapCols : partMapCols,
										partRows : data
									});
				
									partDataTable.setModel(partModel);
								 	partDataTable.bindRows("/partRows");
								 },error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
									},
							 });
					}
				
				   ServerResponse = new sap.ui.commons.TextView({
						design : sap.ui.commons.TextViewDesign.H5
					});
				
				var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
					layoutFixed : true,
					width       : 'auto'
				});
				
				var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
					layoutFixed : true,
					width       : '480px',
					columns     : 2,
					widths      : [ '120px', '240px']
				});
				oLayoutSearch.createRow(searchLabel,oSearch);
				oLayout2.createRow(oLayoutSearch);
			    oLayout2.createRow(partDataTable);
				    
				return oLayout2;
				
		}
				
				
				
				
				
				
				
});
