sap.ui.jsview("com.atachi.base.designer.Task.Task_explore", {
    getControllerName: function() {
        return "com.atachi.base.designer.Task.Task_explore";
    },
    createContent: function(oController) {
        var trxModel = new sap.ui.model.json.JSONModel();
        var TaskModel = new sap.ui.model.json.JSONModel();
        var TaskDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        TaskDataTable.setWidth("680px");
        var TaskMapCols = null;
        var modelTrxCols = null;
        var oSearch = null;
        var searchLabel = new sap.ui.commons.Label({
            text: "Search By Task Name:",
        });
        // this function is use to search result.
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
            },
            suggest: function(oEvent) {
                var filterValue = oEvent.getParameter("value");
                if (filterValue != "") {
                    loadAppUserDataFilter(filterValue + "%");
                } else {
                    loadAppUserData();
                }
            }
        });
        // this view is use to load column name into table
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "AttributeMap";
        oAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "ModelTransaction"
        }];
        
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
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
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1)
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // this view is use to load modeltransaction of bom item.
        TaskDataTable.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            var TaskKeyParam = TaskModel.getProperty("TaskName", selectedRow);
            console.log('TaskKeyParam-' + TaskKeyParam);
            var viewModelTransactionData = {};
            viewModelTransactionData.EntityName = "ModelTransaction";
            viewModelTransactionData.Condition = [{
                ColumnName: "EntityKey",
                Value: TaskKeyParam
            }, ];
            viewModelTransactionData.OrderBy = [{
                ColumnName: "TransactionTime",
                Desc: true
            }];
            viewModelTransactionData.schemaName = schemaPackName;
            viewModelTransactionData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewModelTransactionData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(trxData) {
                    trxModel.setData({
                        trxRows: trxData,
                        trxCols: modelTrxCols
                    });
                    console.log('trxModel-' + trxModel.getJSON());
                    trxTable.setModel(trxModel);
                    trxTable.bindRows("/trxRows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        // this view is use to load column names.
        var viewAttributeMapData = {};
        viewAttributeMapData.EntityName = "AttributeMap";
        viewAttributeMapData.Condition = [{
            ColumnName: "ObjectType",
            Value: "Task"
        }];
        viewAttributeMapData.schemaName = schemaPackName;
        viewAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewAttributeMapData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                TaskMapCols = data;
                console.log(TaskMapCols.length);
                if (TaskMapCols.length > 5) {
                    TaskDataTable.setWidth(170 * TaskMapCols.length + "px");
                } else {
                    TaskDataTable.setWidth("680px");
                }
                for (var index = 0; TaskMapCols.length > index; index++) {
                    if (TaskMapCols[index].UserAttribute == null || TaskMapCols[index].UserAttribute == "") {
                        TaskMapCols[index].UserAttribute = TaskMapCols[index].ApplicationAttribute;
                    }
                }
                loadAppUserData();
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) 
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // this function is use to load bom item data into table.
        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "Task";
            viewData.Condition = {};
            viewData.Projection = {
                TaskName: true,
                Description: true,
                Type: true,
                Parent: true,
                ProjectName: {
                    ProjectName: true
                }
            };
            viewData.OrderBy = [{
                ColumnName: "TaskName",
                Desc: false
            }];
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    TaskModel.setData({
                        TaskMapCols: TaskMapCols,
                        rows: data
                    });
                    console.log("Bom===>", TaskMapCols, data);
                    TaskDataTable.setModel(TaskModel);
                    TaskDataTable.bindAggregation("columns", "/TaskMapCols", function(sId, oContext) {
                        var textTF = new sap.ui.commons.TextField();
                        var sColumnId = oContext.getProperty("ApplicationAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{UserAttribute}",
                            template: textTF.bindValue(oContext.getProperty("ApplicationAttribute")),
                            sortProperty: sColumnId,
                            filterProperty: sColumnId
                        });
                    });
                    TaskDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to load selected data.
        function loadAppUserDataFilter(filterValue) {
            var viewFilterData = {};
            viewFilterData.EntityName = "Task";
            viewFilterData.Condition = [{
                ColumnName: "TaskName",
                Value: filterValue,
                ConType: "like"
            }];
            viewFilterData.Projection = {
                TaskName: true,
                Description: true,
                Type: true,
                Parent: true,
                ProjectName: {
                    ProjectName: true
                }
            };
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewFilterData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    TaskModel.setData({
                        TaskMapCols: TaskMapCols,
                        rows: data
                    });
                    TaskDataTable.setModel(TaskModel);
                    TaskDataTable.bindRows("/rows");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: 'auto'
        });
        // this is use to set layout of search field 
        var oLayoutSearch = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '480px',
            columns: 2,
            widths: ['150px', '240px']
        });
        oLayoutSearch.createRow(searchLabel, oSearch);
        oLayout2.createRow(oLayoutSearch);
        oLayout2.createRow(TaskDataTable);
        return oLayout2;
    }
});