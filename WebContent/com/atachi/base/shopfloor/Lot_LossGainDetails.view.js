sap.ui.jsview("com.atachi.base.shopfloor.Lot_LossGainDetails", {
    getControlerName: function() {
        return "com.atachi.base.shopfloor.Lot_LossGainDetails";
    },
    createContent: function(oController) {
        var quantityFlag 	= true;
        var lotLabel 		= null;
        var lotTF 			= null;
        var orderedQtyLable = null;
        var orderedQtyTF 	= null;
        var currentQtyLabel = null;
        var currentQtyTF 	= null;
        var lossLabel 		= null;
        var lossCheckBox 	= null;
        var reasonLabel 	= null;
        var reasonTF 		= null;
        var quintityLabel 	= null;
        var quintityTF 		= null;
        var lotButton 		= null;
        var serverResponse 	= null;
        var lossGainFlag 	= true;
        var lotMapCols 		= null;
        
        lotLabel = new sap.ui.commons.Label({
            text: "Lot Number:"
        });
        lotTF = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    getLotTableFilterValue(filterValue);
                } else {
                    getLotTableValue();
                }
            }
            
        });
        orderedQtyLable = new sap.ui.commons.Label({
            text: "Ordered Qty:"
        });
        orderedQtyTF = new sap.ui.commons.TextField({});
        currentQtyLabel = new sap.ui.commons.Label({
            text: "Current Qty:"
        });
        lossLabel = new sap.ui.commons.Label({
            text: "Lot Gain:"
        });
        lossCheckBox = new sap.ui.commons.CheckBox({
            change: function() {
                if (lossCheckBox.getChecked()) {
                    lossCheckBox.setText("Loss Active");
                    lossLabel.setText("Lot Loss:");
                    quintityLabel.setText("Loss Quantity:");
                    reasonLabel.setText("Loss Reason:");
                    gerReason("LOSS REASON");
                    lotButton.setText("Record Loss");
                    lossGainFlag = false;
                } else {
                    lossLabel.setText("Lot Gain:");
                    lossCheckBox.setText("Gain Active");
                    quintityLabel.setText("Gain Quantity:");
                    reasonLabel.setText("Gain Reason:");
                    gerReason("GAIN REASON");
                    lotButton.setText("Record Gain");
                    lossGainFlag = true;
                }
            }
        });
        lossCheckBox.setText("Gain Active");
        currentQtyTF = new sap.ui.commons.TextField({});
        reasonLabel = new sap.ui.commons.Label({
            text: "Gain Reason:"
        });
        reasonTF = new sap.ui.commons.DropdownBox({});
        quintityLabel = new sap.ui.commons.Label({
            text: "Gain Quantity:"
        });
        quintityTF = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                quantityFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "")
                	mbox("ERROR", "Loss or Gain Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
                	mbox("ERROR", "Loss or Gain Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (currentValue.trim() <= 0 || currentValue.trim() == null || currentValue.trim() == '') 
                	mbox("ERROR", "Loss or Gain Quantity", ValidationMessages.ATA_0016_EMPTY + "OR Zero");
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    quantityFlag = true;
                }
            }
        });
        lotButton = new sap.ui.commons.Button({
            text: "Record Gain",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createLotDetails
        });
        var reasonCodeTemplate = new sap.ui.core.ListItem({
            text: "{reasonCodeName>ReasonCodesName}"
        });
        var unitTemplate = new sap.ui.core.ListItem({
            text: "{unitName>UnitNumber}"
        });
        gerReason("GAIN REASON");

        function gerReason(category) {
            var reasonCodesModel = new sap.ui.model.json.JSONModel();
            reasonTF.unbindItems();
            var categoryValue = category;
            var viewData = {};
            viewData.EntityName = "ReasonCodes";
            viewData.Condition = [{
                ColumnName: "Category",
                Value: categoryValue
            }];
            viewData.Projection = {
                ReasonCodesName: true
            };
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
                    reasonCodesModel.setData({
                        reasoncodeNameValues: data
                    });
                    console.log('reasonCodesModel---' + reasonCodesModel);
                    sap.ui.getCore().setModel(reasonCodesModel, "reasonCodeName");
                    reasonTF.bindItems("reasonCodeName>/reasoncodeNameValues", reasonCodeTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                },
            });
        }
        var lotTable = new sap.ui.table.DataTable({
            width: '1050px',
            visibleRowCount: 8,
            selectionMode: sap.ui.table.SelectionMode.Single,
            title: "Lot Loss/Gain",
            enableColumnReordering: true,
            editable: true,
        });
        oControl = new sap.ui.commons.TextView().bindProperty("text", "LotNumber");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Lot Number"
            }),
            template: oControl,
            sortProperty: "LotNumber",
            filterProperty: "LotNumber"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "OperationName");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Operation Name"
            }),
            template: oControl,
            sortProperty: "OperationName",
            filterProperty: "OperationName"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "UserName");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "User Name"
            }),
            template: oControl,
            sortProperty: "UserName",
            filterProperty: "UserName"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ContextKey/ContextId");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Context Key"
            }),
            template: oControl,
            sortProperty: "ContextKey/ContextId",
            filterProperty: "ContextKey/ContextId"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Loss");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Loss"
            }),
            template: oControl,
            sortProperty: "Loss",
            filterProperty: "Loss"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "Gain");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Gain"
            }),
            template: oControl,
            sortProperty: "Gain",
            filterProperty: "Gain"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "ReasonCodeName");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Reason"
            }),
            template: oControl,
            sortProperty: "ReasonCodeName",
            filterProperty: "ReasonCodeName"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "AdjustmentDate");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Adjustment Date"
            }),
            template: oControl,
            sortProperty: "AdjustmentDate",
            filterProperty: "AdjustmentDate"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "CurrentQuantity");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Current Qty"
            }),
            template: oControl,
            sortProperty: "CurrentQuantity",
            filterProperty: "CurrentQuantity"
        }));
        oControl = new sap.ui.commons.TextView().bindProperty("text", "OriginalQuantity");
        lotTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Original Qty"
            }),
            template: oControl,
            sortProperty: "OriginalQuantity",
            filterProperty: "OriginalQuantity"
        }));
        serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        orderedQtyTF.setEditable(false);
        currentQtyTF.setEditable(false);

        function verifyAttibuteField() {
            var lotnumber = lotTF.getValue();
            var currentqty = currentQtyTF.getValue();
            var orderedQty = orderedQtyTF.getValue();
            var lossGainValue = parseFloat(quintityTF.getValue());
            var totalQty = parseFloat(currentqty) + parseFloat(lossGainValue);
            var totalLess = parseFloat(currentqty) - parseFloat(lossGainValue);
            console.log("currentqty...", currentqty);
            console.log("orderedQty...", orderedQty);
            console.log("lossGainValue...", lossGainValue);
            console.log("totalQty...", totalQty);
            if (lotnumber == "") {
                serverResponse.setText("Please enter Lot Number.");
                return false;
            } else if (lossGainValue == "") {
                serverResponse.setText("Please enter Current Quantity.");
                return false;
            } else if (orderedQty == "") {
                serverResponse.setText("Please enter Order Quantity.");
                return false;
            } else if (quintityTF.getValue() == "") {
                serverResponse.setText("Please enter the Gain/Loss Quantity.");
                return false;
            } else if (lossGainValue == 0) {
                quintityTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Gain/Loss Quantity ", "Gain/Loss Quantity should not be zero!");
                return false;
            } else if (!quantityFlag) {
                mbox("ERROR", "Loss or Gain Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            } else if (parseFloat(currentqty) > parseFloat(orderedQty)) {
                serverResponse.setText("Current Quantity should be Less than Ordered Quantity");
                return false;
            } else if (lossGainFlag) {
                if (totalQty > orderedQty) {
                    serverResponse.setText("Current Quantity + Gain Quantity should be less than Ordered Quantity.");
                    return false;
                }
                return true;
            } else if (lotTF.getValue() == null || lotTF.getValue() == '') {
                serverResponse.setText("Please Enter the Lot Number");
                return false;
            } else if (!lossGainFlag) {
                if (totalLess < 0) {
                    serverResponse.setText("Total Quantity should be less than Ordered Quantity.");
                    return false;
                }
                return true;
            }
            quintityTF.setValueState(sap.ui.core.ValueState.Success);
            return true;
        }

        function createLotDetails() {
            if (orderedQtyTF.getValue() != "" || orderedQtyTF.getValue() != null) {
                serverResponse.setText("");
                var lotnumber = lotTF.getValue();
                var date = new Date();
                var currentqty = currentQtyTF.getValue();
                var lossGainValue = quintityTF.getValue();
                var data = {};
                var createJSONData = {};
                if (verifyAttibuteField()) {
                    if (lossGainFlag) {
                        var gainValue = +currentqty + +lossGainValue;
                        console.log("gainValue--", gainValue);
                        data.LotNumber = lotnumber;
                        data.UnitKey = lotnumber;
                        data.OperationName = CONTEXT_OBJECT.OperationName;
                        data.UserName = sessionUserId;
                        data.ContextKey = CONTEXT_OBJECT.ContextId;
                        data.Loss = 0;
                        data.Gain = quintityTF.getValue();
                        data.ReasonCodeName = reasonTF.getValue();
                        data.AdjustmentDate = date;
                        data.CurrentQuantity = gainValue;
                        data.OriginalQuantity = orderedQtyTF.getValue();
                    } else {
                        var lossValue = currentqty - lossGainValue;
                        console.log("lossValue--", lossValue);
                        data.LotNumber = lotnumber;
                        data.UnitKey = lotnumber;
                        data.OperationName = CONTEXT_OBJECT.OperationName;
                        data.UserName = sessionUserId;
                        data.ContextKey = CONTEXT_OBJECT.ContextId;
                        data.Loss = quintityTF.getValue();
                        data.Gain = 0;
                        data.ReasonCodeName = reasonTF.getValue();
                        data.AdjustmentDate = date;
                        data.CurrentQuantity = lossValue;
                        data.OriginalQuantity = orderedQtyTF.getValue();
                    }
                    console.log("data", data);
                    createJSONData.EntityName = "LotLossGain";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateLotLossGain.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            serverResponse.setText(response);
                            Refresh();
                            getLotTableFilterValue(lotnumber);
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1)
                                serverResponse.setText(JSON.stringify(response.responseText));
                            else serverResponse.setText("Invalid Service Name");
                        },
                    });
                }
            }
        }

        function Refresh() {
            orderedQtyTF.setValue("");
            currentQtyTF.setValue("");
            reasonTF.setValue("");
            quintityTF.setValue("");
        }

        function getLotTableFilterValue(filterValue) {
            orderedQtyTF.setValue("");
            currentQtyTF.setValue("");
            var lotfilterModel = new sap.ui.model.json.JSONModel();
            var viewFilterData = {};
            viewFilterData.EntityName = "LotLossGain";
            viewFilterData.Match = {
                LotNumber: filterValue
            };
            viewFilterData.Projection = {
                LotNumber: true,
                OperationName: true,
                UserName: true,
                ContextKey: {
                    ContextId: true
                },
                Loss: true,
                Gain: true,
                ReasonCodeName: true,
                AdjustmentDate: true,
                CurrentQuantity: true,
                OriginalQuantity: true
            };
            viewFilterData.TimeZone = [{
                ColumnName: "AdjustmentDate"
            }];
            viewFilterData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                    var results = data;
                    if (results != null && results.length > 0) {
                        lotfilterModel.setData({
                            rows: data
                        });
                        lotTable.setModel(lotfilterModel);
                        lotTable.bindRows("/rows");
                        var len = results.length - 1;
                        console.log("len", len);
                        serverResponse.setText("");
                        orderedQtyTF.setValue(results[len].OriginalQuantity);
                        orderedQtyTF.setEditable(false);
                        currentQtyTF.setValue(results[len].CurrentQuantity);
                        currentQtyTF.setEditable(false);
                    } else {
                        if (filterValue.split("_").length > 1) {
                            var viewFilterData = {};
                            viewFilterData.EntityName = "LotContents";
                            viewFilterData.Match = {
                                ChildLotNumber: filterValue
                            };
                            viewFilterData.Projection = {
                                LotQuantity: true
                            };
                            viewFilterData.schemaName = schemaPackName;
                            viewFilterData.cdsName    = cdsName;
                            
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                                    serverResponse.setText("");
                                    console.log("data...", data);
                                    orderedQtyTF.setValue(data[0].LotQuantity);
                                    orderedQtyTF.setEditable(false);
                                    currentQtyTF.setValue(data[0].LotQuantity);
                                    currentQtyTF.setEditable(false);
                                    lotTable.bindRows("");
                                    
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) 
                                    	serverResponse.setText(JSON.stringify(response.responseText));
                                    else serverResponse.setText("Invalid Service Name");
                                },
                            });
                        } else {
                            var viewFilterData = {};
                            viewFilterData.EntityName = "RuntimeUnitStatus";
                            viewFilterData.Match = {
                                UnitKey: {
                                    UnitNumber: filterValue
                                },
                                Status: "UNIT_STARTED"
                            };
                            viewFilterData.Projection = {
                                QtyStarted: true
                            };
                            viewFilterData.schemaName = schemaPackName;
                            viewFilterData.cdsName    = cdsName;
                            
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(viewFilterData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(runtimeData) {
                                    if (runtimeData.length > 0) {
                                        serverResponse.setText("");
                                        console.log("data...", runtimeData);
                                        orderedQtyTF.setValue(parseFloat(runtimeData[0].QtyStarted));
                                        orderedQtyTF.setEditable(false);
                                        currentQtyTF.setValue(parseFloat(runtimeData[0].QtyStarted));
                                        currentQtyTF.setEditable(false);
                                        lotTable.bindRows("");
                                    } else {
                                        lotTable.bindRows("");
                                        serverResponse.setText("Invalid Lot Number or Not started.");
                                    }
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) 
                                    	serverResponse.setText(JSON.stringify(response.responseText));
                                    else serverResponse.setText("Invalid Service Name");
                                },
                            });
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                },
            });
        }
        //  getLotTableValue();
        function getLotTableValue() {
            var viewData = {};
            viewData.EntityName = "LotLossGain";
            viewData.Condition = {};
            viewData.Projection = {
                LotNumber: true,
                OperationName: true,
                UserName: true,
                ContextKey: {
                    ContextId: true
                },
                Loss: true,
                Gain: true,
                ReasonCodeName: true,
                AdjustmentDate: true,
                CurrentQuantity: true,
                OriginalQuantity: true
            };
            lotTableModel = new sap.ui.model.json.JSONModel();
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
                    orderedQtyTF.setValue("");
                    currentQtyTF.setValue("");
                    serverResponse.setText("");
                    console.log("Tabledata--", data);
                    lotTableModel.setData({
                        lotTableValues: data
                    });
                    lotTable.setModel(lotTableModel);
                    lotTable.bindRows("/lotTableValues");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                },
            });
        }
        var lotLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1100px',
            columns: 6,
            widths: ['150px', '210px', '150px', '150px', '150px', '150px']
        });
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(5);
        serverResponseMLC.addContent(serverResponse);
        var lotStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        lotStatusCellMLC.setColSpan(8);
        lotStatusCellMLC.addContent(lotTable);
        lotLayout.createRow(lotLabel, lotTF);
        lotLayout.createRow(orderedQtyLable, orderedQtyTF);
        lotLayout.createRow(currentQtyLabel, currentQtyTF);
        lotLayout.createRow(lossLabel, lossCheckBox);
        lotLayout.createRow(reasonLabel, reasonTF);
        lotLayout.createRow(quintityLabel, quintityTF);
        lotLayout.createRow(lotButton);
        lotLayout.createRow(serverResponseMLC);
        lotLayout.createRow(lotStatusCellMLC);
        return lotLayout;
    }
});