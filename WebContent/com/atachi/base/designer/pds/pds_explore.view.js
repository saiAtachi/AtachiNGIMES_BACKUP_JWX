sap.ui.jsview("com.atachi.base.designer.pds.pds_explore", {
		getControllerName: function() {
			return "com.atachi.base.designer.pds.pds_explore";
		},
    // this function is use to crate Content table
     createContent: function(oController) {
		        var trxModel = new sap.ui.model.json.JSONModel();
		        var pdsModel = new sap.ui.model.json.JSONModel();
		        
		        var pdsDataTable = new sap.ui.table.DataTable({
		            visibleRowCount :  5,
		            selectionMode   : sap.ui.table.SelectionMode.Single,
		            editable        : true
		        });
		        
		        pdsDataTable.setWidth("680px");
		        var pdsMapCols 		= null;
		        var modelTrxCols    = null;
		        var oSearch		    = null;
		        
		        var searchLabel = new sap.ui.commons.Label({
		            text: "Search By PDS Name:",
		        });
		        
		        // this function is use to search Pds.
		        oSearch = new sap.ui.commons.SearchField({
		            enableListSuggest: false,
		            enableClear: true,
		            startSuggestion: 0,
		            search: function(oEvent) {
		                var filterValue = oEvent.getParameter("query");
		                if (filterValue != "") {
		                    loadAppUserDataFilter(filterValue + "%");
		                } else {
		                    loadAppUserData();
		                }
		            },suggest: function(oEvent) {
		                var filterValue = oEvent.getParameter("value");
		                if (filterValue != "") {
		                    loadAppUserDataFilter(filterValue + "%");
		                } else {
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
			            type		: "POST",
			            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			            contentType	: "application/json",
			            data		: JSON.stringify(oAttributeMapData),
			            dataType	: "json",
			            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			            complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			            success: function(data) {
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
				                trxTable.bindAggregation("columns", "/trxCols", function(sId, oContext) {
				                    var textTF = new sap.ui.commons.TextField();
				                    textTF.setEditable(stringToBoolean(oContext.getProperty("ColumnEditType")));
				                    return new sap.ui.table.Column(sId, {
				                        label: "{UserAttribute}",
				                        template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
				                    });
				                });
				                trxTable.bindRows("/trxRows");
			            },error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        // this function is use to atach data into row.
		        pdsDataTable.attachRowSelect(function(event) {
			            var selectedRow = event.getParameter("rowContext");
			            console.log('selectedRow-' + selectedRow);
			            var pdsKeyParam = pdsModel.getProperty("PdsName", selectedRow);
			            console.log('pdsKeyParam-' + pdsKeyParam);
			            var viewModelTransactionData = {};
			            viewModelTransactionData.EntityName = "ModelTransaction";
			            viewModelTransactionData.Condition = [{
			                ColumnName: "EntityKey",
			                Value: pdsKeyParam
			            }, ];
			            viewModelTransactionData.OrderBy = [{
			                ColumnName : "TransactionTime",
			                Desc       : true
			            }];
			           
			            viewModelTransactionData.TimeZone = [{
			                ColumnName: "TransactionTime"
			            }];
			            viewModelTransactionData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
			            
			            viewModelTransactionData.schemaName = schemaPackName;
			            viewModelTransactionData.cdsName    = cdsName;
			            
			            $.ajax({
				                type		: "POST",
				                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                contentType	: "application/json",
				                data		: JSON.stringify(viewModelTransactionData),
				                dataType	: "json",
				                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                complete: function(data) {sap.ui.core.BusyIndicator.hide();},
				                success: function(trxData) {
				                    trxModel.setData({
				                        trxRows: trxData,
				                        trxCols: modelTrxCols
				                    });
				                    console.log('trxModel-' + trxModel.getJSON());
				                    trxTable.setModel(trxModel);
				                    trxTable.bindRows("/trxRows");
				                },error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
			            });
		        });
		        
		        var viewAttributeMapData		 = {};
		        viewAttributeMapData.EntityName  = "AttributeMap";
		        viewAttributeMapData.Condition  = [{
		            ColumnName: "ObjectType",
		            Value: "ProcessDataSet"
		        }];
		        
		        viewAttributeMapData.schemaName = schemaPackName;
		        viewAttributeMapData.cdsName    = cdsName;
		        
		        $.ajax({
			            type		: "POST",
			            url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			            contentType	: "application/json",
			            data		: JSON.stringify(viewAttributeMapData),
			            dataType	: "json",
			            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			            complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			            success		: function(data) {
			                pdsMapCols = data;
			                console.log(pdsMapCols.length);
			                if (pdsMapCols.length > 5) {
			                    pdsDataTable.setWidth(170 * pdsMapCols.length + "px");
			                }else{
			                    pdsDataTable.setWidth("680px");
			                }
			                for (var index = 0; pdsMapCols.length > index; index++) {
			                    if (pdsMapCols[index].UserAttribute == null || pdsMapCols[index].UserAttribute == "") {
			                        pdsMapCols[index].UserAttribute = pdsMapCols[index].ApplicationAttribute;
			                    }
			                }
			                loadAppUserData();
			            },error: function(response) {
			                console.log("Request Failed==>", response);
			                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                else ServerResponse.setText("Invalid Service Name");
			            },
		        });
		        
		        // this function is use to atach  data into system. 
		        function loadAppUserData() {
		                var viewData = {};
		                viewData.EntityName = "ProcessDataSet";
		                viewData.Condition = {};
		                viewData.Projection = {
		                    PdsName			: true,
		                    PdsDescription	: true,
		                    PdsType			: true,
		                    AttributeSetColumn: ATTR_SET_PROJECTION
		                };
		                viewData.OrderBy = [{
		                    ColumnName: "PdsName",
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
			                    beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                    complete: function(data) {sap.ui.core.BusyIndicator.hide();},
			                    success: function(data) {
			                        pdsModel.setData({
			                            pdsMapCols: pdsMapCols,
			                            rows: data
			                        });
			                        console.log("Configuration===>", pdsMapCols, data);
			                        pdsDataTable.setModel(pdsModel);
			                        pdsDataTable.bindAggregation("columns", "/pdsMapCols", function(sId, oContext) {
			                            var textTF     = new sap.ui.commons.TextField();
			                            var sColumnId  = oContext.getProperty("ApplicationAttribute");
			                            return new sap.ui.table.Column(sId, {
			                                label: "{UserAttribute}",
			                                template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
			                                sortProperty: sColumnId,
			                                filterProperty: sColumnId
			                            });
			                        });
			                        pdsDataTable.bindRows("/rows");
			                    },error: function(response) {
			                        console.log("Request Failed==>", response);
			                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
			                        else ServerResponse.setText("Invalid Service Name");
			                    },
		                });
		            }
		        
		         //  this function is use to filter data with help of selected pds tree
		        function loadAppUserDataFilter(filterValue) {
		            var viewFilterData        = {};
		            viewFilterData.EntityName = "ProcessDataSet";
		            viewFilterData.Condition  = [{
		                ColumnName   : "PdsName",
		                Value        : filterValue,
		                ConType      : "like"
		            }];
		            viewFilterData.Projection = {
		                PdsName: true,
		                PdsDescription: true,
		                PdsType: true,
		                AttributeSetColumn: ATTR_SET_PROJECTION
		            };
		            
		            viewFilterData.schemaName = schemaPackName;
		            viewFilterData.cdsName    = cdsName;
		            
		            $.ajax({
			                type		: "POST",
			                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			                contentType	: "application/json",
			                data		: JSON.stringify(viewFilterData),
			                dataType	: "json",
			                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
			                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
			                success	: function(data) {
			                    pdsModel.setData({
			                        pdsMapCols: pdsMapCols,
			                        rows: data
			                    });
			                    pdsDataTable.setModel(pdsModel);
			                    pdsDataTable.bindRows("/rows");
			                },error: function(response) {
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
		            layoutFixed		: true,
		            width			: '480px',
		            columns			: 2,
		            widths			: ['130px', '240px']
		        });
		        
		        oLayoutSearch.createRow(searchLabel, oSearch);
		        oLayout2.createRow(oLayoutSearch);
		        oLayout2.createRow(pdsDataTable);
		        return oLayout2;
      }
 });
