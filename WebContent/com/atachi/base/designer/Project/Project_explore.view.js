sap.ui.jsview("com.atachi.base.designer.Project.Project_explore", {
			getControllerName: function () {
				return "com.atachi.base.designer.Project.Project_explore";
			},
    	createContent: function (oController) {
		        var trxModel 			= new sap.ui.model.json.JSONModel();
		        var ProjectModel 		= new sap.ui.model.json.JSONModel();
		        var ProjectDataTable 	= new sap.ui.table.DataTable({
		            visibleRowCount		: 5,
		            selectionMode		: sap.ui.table.SelectionMode.Single
		        });
		        
		        ProjectDataTable.setWidth("680px");
		        var ProjectMapCols 	= null;
		        var modelTrxCols 	= null;
		        var oSearch 		= null;
		        
		        var searchLabel = new sap.ui.commons.Label({
		            text: "Search By Project Name:",
		        });
		        
		        oSearch = new sap.ui.commons.SearchField({
		            enableListSuggest	: false,
		            enableClear			: true,
		            startSuggestion		: 0,
		            search: function (oEvent) {
		                var filterValue = oEvent.getParameter("query");
		                if (filterValue != "") {
		                    loadAppUserDataFilter(filterValue + "%");
		                }else{
		                    loadAppUserData();
		                }
		            },suggest: function (oEvent) {
		                var filterValue = oEvent.getParameter("value");
		                if (filterValue != "") {
		                    loadAppUserDataFilter(filterValue + "%");
		                } else {
		                    loadAppUserData();
		                }
		            }
		        });
		        
		        var oAttributeMapData 			= {};
		        oAttributeMapData.EntityName 	= "AttributeMap";
		        oAttributeMapData.Condition 	= [{
		            ColumnName	: "ObjectType",
		            Value		: "ModelTransaction"
		        }];
		        
		        oAttributeMapData.schemaName = schemaPackName;
		        oAttributeMapData.cdsName    = cdsName
		        
		        $.ajax({
			            type		: "POST",
			            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			            contentType	: "application/json",
			            data		: JSON.stringify(oAttributeMapData),
			            dataType	: "json",
			            beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			            complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			            success		: function (data) {
			                modelTrxCols = data;
			                for (var index = 0; modelTrxCols.length > index; index++) {
			                    if (modelTrxCols[index].UserAttribute == null || modelTrxCols[index].UserAttribute == "") {
			                        modelTrxCols[index].UserAttribute = modelTrxCols[index].ApplicationAttribute;
			                    }
			                }
			                trxData = {};
			                trxModel.setData({
			                    trxRows: trxData,
			                    trxCols: modelTrxCols
			                });
			                trxTable.setModel(trxModel);
			                trxTable.bindAggregation("columns", "/trxCols", function (sId, oContext) {
			                    var textTF = new sap.ui.commons.TextField();
			                    textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
			                    return new sap.ui.table.Column(sId, {
			                        label: "{UserAttribute}",
			                        template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
			                    });
			                });
			                trxTable.bindRows("/trxRows");
			            },error: function (response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        
		        ProjectDataTable.attachRowSelect(function (event) {
		        		var selectedRow 					= event.getParameter("rowContext");
			            var ProjectKeyParam 				= ProjectModel.getProperty("ProjectName", selectedRow);
			            var viewModelTransactionData 		= {};
			            viewModelTransactionData.EntityName = "ModelTransaction";
			            viewModelTransactionData.Condition 	= [{
			                ColumnName: "EntityKey",
			                Value: ProjectKeyParam
			            }, ];
			            viewModelTransactionData.OrderBy = [{
			                ColumnName: "TransactionTime",
			                Desc: true
			            }];
			            
			            viewModelTransactionData.TimeZone = [{
			                ColumnName: "TransactionTime"
			            }];
			            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
			            
			            viewModelTransactionData.schemaName = schemaPackName;
			            viewModelTransactionData.cdsName    = cdsName
			            
			            $.ajax({
				                type		: "POST",
				                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                contentType	: "application/json",
				                data		: JSON.stringify(viewModelTransactionData),
				                dataType	: "json",
				                beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
				                complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
				                success		: function (trxData) {
				                    trxModel.setData({
				                        trxRows: trxData,
				                        trxCols: modelTrxCols
				                    });
				                    console.log('trxModel-' + trxModel.getJSON());
				                    trxTable.setModel(trxModel);
				                    trxTable.bindRows("/trxRows");
				                },error: function (response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			              });
		           });
		        
		        
		        // this view is use to load column names.
		        var viewAttributeMapData = {};
		        viewAttributeMapData.EntityName = "AttributeMap";
		        viewAttributeMapData.Condition = [{
		            ColumnName: "ObjectType",
		            Value: "Project"
		        }];
		        viewAttributeMapData.schemaName = schemaPackName;
		        viewAttributeMapData.cdsName    = cdsName;
		        
		        $.ajax({
			            type		: "POST",
			            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			            contentType	: "application/json",
			            data		: JSON.stringify(viewAttributeMapData),
			            dataType	: "json",
			            beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			            complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			            success		: function (data) {
			                ProjectMapCols = data;
			                console.log(ProjectMapCols.length);
			                if (ProjectMapCols.length > 5) {
			                    ProjectDataTable.setWidth(170 * ProjectMapCols.length + "px");
			                } else {
			                    ProjectDataTable.setWidth("680px");
			                }
			                for (var index = 0; ProjectMapCols.length > index; index++) {
			                    if (ProjectMapCols[index].UserAttribute == null || ProjectMapCols[index].UserAttribute == "") {
			                        ProjectMapCols[index].UserAttribute = ProjectMapCols[index].ApplicationAttribute;
			                    }
			                }
			                loadAppUserData();
			            },error: function (response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        // this function is use to load bom item data into table.
		        function loadAppUserData() {
		                var viewData = {};
		                viewData.EntityName = "Project";
		                viewData.Condition = {};
		                viewData.Projection = {
		                    ProjectName: true,
		                    Description: true,
		                    CustomerName: true,
		                    AddressType: true,
		                    StartDate: true,
		                    CloseDate: true
		                };
		                viewData.OrderBy = [{
		                    ColumnName: "ProjectName",
		                    Desc: false
		                }];
		                viewData.Limit = 500;
		                
		                viewData.schemaName = schemaPackName;
		                viewData.cdsName    = cdsName;
		                
		                $.ajax({
			                    type		: "POST",
			                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                    contentType	: "application/json",
			                    data		: JSON.stringify(viewData),
			                    dataType	: "json",
			                    beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			                    success		: function (data) {
				                        ProjectModel.setData({
				                            ProjectMapCols: ProjectMapCols,
				                            rows: data
				                        });
				                        console.log("Bom===>", ProjectMapCols, data);
				                        ProjectDataTable.setModel(ProjectModel);
				                        ProjectDataTable.bindAggregation("columns", "/ProjectMapCols", function (sId, oContext) {
				                            var textTF = new sap.ui.commons.TextField();
				                            var sColumnId = oContext.getProperty("ApplicationAttribute");
				                            return new sap.ui.table.Column(sId, {
				                                label: "{UserAttribute}",
				                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
				                                sortProperty: sColumnId,
				                                filterProperty: sColumnId
				                            });
				                        });
				                        ProjectDataTable.bindRows("/rows");
			                    },error: function (response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		          }
		        
		         // this function is use to load selected data.
		        function loadAppUserDataFilter(filterValue) {
		            var viewFilterData 			= {};
		            viewFilterData.EntityName 	= "Project";
		            viewFilterData.Condition 	= [{
		                ColumnName: "ProjectName",
		                Value: filterValue,
		                ConType: "like"
		            }];
		            viewFilterData.Projection = {
		                ProjectName		: true,
		                Description		: true,
		                AddressType		: true,
		                CustomerName	: true,
		                StartDate		: true,
		                CloseDate		: true
		            };
		            viewFilterData.schemaName = schemaPackName;
		            viewFilterData.cdsName    = cdsName;
		            
		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(viewFilterData),
			                dataType	: "json",
			                beforeSend	: function (data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function (data) {sap.ui.core.BusyIndicator.hide();},
			                success		: function (data) {
			                    ProjectModel.setData({
			                        ProjectMapCols: ProjectMapCols,
			                        rows: data
			                    });
			                    ProjectDataTable.setModel(ProjectModel);
			                    ProjectDataTable.bindRows("/rows");
			                },error: function (response) {
			                    console.log("Request Failed==>", response);
			                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                    else ServerResponse.setText("Invalid Service Name");
			                },
		            });
		        }
		        
		        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: 'auto'
		        });
		        
		        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
		            layoutFixed	: true,
		            width		: '480px',
		            columns		: 2,
		            widths		: ['150px', '240px']
		        });
		        
		        oLayoutSearch.createRow(searchLabel, oSearch);
		        oLayout2.createRow(oLayoutSearch);
		        oLayout2.createRow(ProjectDataTable);
		        return oLayout2;
         }
   });
