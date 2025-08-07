sap.ui.jsview("com.atachi.base.shopfloor.lotMerging", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.lotMerging";
    },
    createContent: function(oController) {
        var consumedCols = {
            "cols": [{
                "ColumnName"		: "LotNumber",
                "BindingAttribute"	: "UnitKey/UnitNumber",
                "width"				: "130px"
            }, {
                "ColumnName"		: "ChildLotNumber",
                "BindingAttribute"	: "ChildLotNumber",
                "width"				: "140px"
            }, {
                "ColumnName"		: "ChildSequence",
                "BindingAttribute"	: "ChildSequence",
                "width"				: "140px"
            }, {
                "ColumnName"		: "SplitLevel",
                "BindingAttribute"	: "SplitLevel",
                "width"				: "130px"
            }, {
                "ColumnName"		: "MergedWithParent",
                "BindingAttribute"	: "MergedWithParent",
                "width"				: "130px"
            }, {
                "ColumnName"		: "LotQuantity",
                "BindingAttribute"	: "LotQuantity",
                "width"				: "130px"
            }, {
                "ColumnName"		: "Ancestor",
                "BindingAttribute"	: "Ancestor",
                "width"				: "130px"
            }, {
                "ColumnName"		: "SplitAtOperation",
                "BindingAttribute"	: "SplitAtOperation",
                "width"				: "130px"
            }, {
                "ColumnName"		: "MergedAtOperation",
                "BindingAttribute"	: "MergedAtOperation",
                "width"				: "70px"
            }, {
                "ColumnName"		: "EqualSplit",
                "BindingAttribute"	: "EqualSplit",
                "width"				: "70px"
            }, {
                "ColumnName"		: "WorkFlowName",
                "BindingAttribute"	: "UnitKey/PartKey/SpecificationName/WorkFlowName/WorkflowName",
                "width"				: "70px"
            }, ]
        };
        var unitNumberLabel 	= null;
        var unitNumberTF 		= null;
        var lotQuantityLabel 	= null;
        var lotQuantityTF 		= null;
        var remainingQtyLabel 	= null;
        var remainingQtyTF 		= null;
        var ServerResponse 		= null;
        var lotsContentDataTable= null;
        var mergeLotButton	 	= null;
        var lotsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px'
        });
        unitNumberLabel = new sap.ui.commons.Label({
            text: "Lot Number:"
        });
        unitNumberTF = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    clearAllfields();
                    lotsvalueData(filterValue);
                }
            }
         
        });

        function clearAllfields() {
            lotQuantityTF.setValue('');
            remainingQtyTF.setValue('');
            lotsContentDataTable.destroyNoData();
            lotsContentDataTable.clearSelection();
            ServerResponse.setText("");
        }
        lotQuantityLabel = new sap.ui.commons.Label({
            text: "Planned Quantiy:"
        });
        lotQuantityTF = new sap.ui.commons.TextField({
            tooltip: "Planned Quantiy",
            editable: false
        });
        remainingQtyLabel = new sap.ui.commons.Label({
            text: "Merged Quantiy:"
        });
        remainingQtyTF = new sap.ui.commons.TextField({
            tooltip: "Remaining Quantiy",
            editable: false
        });
        mergeLotButton = new sap.ui.commons.Button({
            text: "MergeLot",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: mergeLotDetails
        });
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        lotsContentDataTable = new sap.ui.table.DataTable({
            width: '1069px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            enableColumnReordering: true,
            editable: true,
        });
        mergeLotButton.setEnabled(false);

        function lotsvalueData(unitNumber) {
            var lotModel = new sap.ui.model.json.JSONModel();
            lotsContentDataTable.destroyNoData();
            lotsContentDataTable.clearSelection();
            var viewData = {};
            viewData.EntityName = "LotContents";
            if (unitNumber != null) viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNumber
                } 
            };
            viewData.Projection = {
                UnitKey: {
                    UnitNumber: true,
                    OrderItemObj: {
                        Quantity: true
                    },
                    PartKey: {
                        SpecificationName: {
                            WorkFlowName: {
                                WorkflowName: true
                            }
                        }
                    }
                },
                ChildLotNumber: true,
                ChildSequence: true,
                SplitLevel: true,
                MergedWithParent: true,
                LotQuantity: true,
                Ancestor: true,
                SplitAtOperation: true,
                MergedAtOperation: true,
                EqualSplit: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue) {
                    if (unitDatavalue == null || unitDatavalue == '') {
                      
                        lotModel.setData({
                            rowvalue: unitDatavalue,
                            consumedCols: consumedCols
                        });
                        lotsContentDataTable.setModel(lotModel);
                        ServerResponse.setText("No Lot Found On Operation-" + CONTEXT_OBJECT.OperationName);
                    } else {
                        lotQuantityTF.setValue(unitDatavalue[0].UnitKey.OrderItemObj.Quantity);
                        var remaing = 0;
                        for (var i = 0; i < unitDatavalue.length; i++) {
                            if (unitDatavalue[i].MergedWithParent == "TRUE") remaing = remaing + parseFloat(unitDatavalue[i].LotQuantity);
                        }
                        remainingQtyTF.setValue(remaing);
                        lotModel.setData({
                            rowvalue: unitDatavalue,
                            consumedCols: consumedCols
                        });
                        lotsContentDataTable.setModel(lotModel);
                        lotsContentDataTable.bindAggregation("columns", "/consumedCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        lotsContentDataTable.bindRows("/rowvalue");
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        lotsContentDataTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = lotsContentDataTable.getModel();
            var MergedWithParent = data.getProperty("MergedWithParent", selectedRowIndex);
            if (MergedWithParent == "FALSE") {
                mergeLotButton.setEnabled(true);
            } else {
                mergeLotButton.setEnabled(false);
            }
        });

        function mergeLotDetails() {
            var data = lotsContentDataTable.getModel();
            var index = lotsContentDataTable.getContextByIndex(lotsContentDataTable.getSelectedIndex());
            var UnitNumber = data.getProperty("UnitKey/UnitNumber", index);
            var ChildLotNumber = data.getProperty("ChildLotNumber", index);
            var LotQuantity = data.getProperty("LotQuantity", index);
            var Ancestor = data.getProperty("Ancestor", index);
            var lotsData = {};
            var createJSONData = {};
            lotsData.UnitNumber = UnitNumber;
            lotsData.ChildLotNumber = ChildLotNumber;
            lotsData.LotQuantity = LotQuantity;
            lotsData.Ancestor = Ancestor;
            lotsData.ContextId = CONTEXT_OBJECT.ContextId;
            lotsData.OperationName = CONTEXT_OBJECT.OperationName;
            createJSONData.JSONEntityData = lotsData;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/LotMerging.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    ServerResponse.setText(data);
                    lotsvalueData(UnitNumber);
                    lotsContentDataTable.clearSelection();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        lotsLayout.createRow(unitNumberLabel, unitNumberTF);
        lotsLayout.createRow(lotQuantityLabel, lotQuantityTF);
        lotsLayout.createRow(remainingQtyLabel, remainingQtyTF, mergeLotButton);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        lotsLayout.createRow(serverResponseMLC);
        var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(6);
        serverResponseDT.addContent(lotsContentDataTable);
        lotsLayout.createRow(serverResponseDT);
        return lotsLayout;
    }
});