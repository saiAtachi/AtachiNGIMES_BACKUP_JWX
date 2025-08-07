sap.ui.jsview("com.atachi.base.shopfloor.LotSplit", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.LotSplit";
    },
    createContent: function(oController) {
        consumedCols = {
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
                "width"				: "50px"
            }, {
                "ColumnName"		: "SplitLevel",
                "BindingAttribute"	: "SplitLevel",
                "width"				: "50px"
            }, {
                "ColumnName"		: "MergedWithParent",
                "BindingAttribute"	: "MergedWithParent",
                "width"				: "130px"
            }, {
                "ColumnName"		: "LotQuantity",
                "BindingAttribute"	: "LotQuantity",
                "width"				: "70px"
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
            }, ]
        };
        Lotflag = false;
        var lotsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['200px', '200px', '200px', '200px', '200px']
        });
        var mergeLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '480px',
            columns: 3,
            widths: ['160px', '160px', '160px']
        });
        var noofchildQuantityFlag 	= false;
        var childQuantityFlag 		= false;
        var equalSplitLabel 		= null;
        var equalSplitCB 			= null;
        var noOfChildLabel 			= null;
        var noOfChildTF 			= null;
        var plannedqtyLabel 		= null;
        var plannedqtyTF 			= null;
        var remaingQtyLabel 		= null;
        var childQtyLabel 			= null;
        var childQtyTF 				= null;
        var splitQty 				= null;
        var ServerResponse 			= null;
        var lotsContentDataTable 	= null;
        var unitNumberTF 			= null;
        var unitNumberLabel 		= null;
        var Ancestor_Value 			= null;
        var ChildLotNumber_Value 	= null;
        
        var availableListBox;
        var selectedListBox;
        var lotModel = new sap.ui.model.json.JSONModel();
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '460px',
            columns: 3,
            widths: ['170px', '65px', '215px']
        });
        availableListBox = new sap.ui.commons.ListBox();
        availableListBox.setWidth("160px");
        availableListBox.setHeight("200px");
        availableListBox.scrollToIndex(1);
        availableListBox.setAllowMultiSelect(true);
        availableListBox.removeAllItems();
        selectedListBox = new sap.ui.commons.ListBox();
        selectedListBox.setWidth("160px");
        selectedListBox.setHeight("200px");
        selectedListBox.scrollToIndex(1);
        selectedListBox.setAllowMultiSelect(true);
        selectedListBox.removeAllItems();
        var addItemsButton = new sap.ui.commons.Button({
            press: addItemsToList
        });
        addItemsButton.addStyleClass("tallButton");
        addItemsButton.setIcon("images/right_one.jpg");
        var addAllItemsButton = new sap.ui.commons.Button({
            press: addItemsToListAll
        });
        addAllItemsButton.addStyleClass("tallButton");
        addAllItemsButton.setIcon("images/right_all.jpg");
        var removeItemButton = new sap.ui.commons.Button({
            press: removeItemsToList
        });
        removeItemButton.addStyleClass("tallButton");
        removeItemButton.setIcon("images/left_one.jpg");
        var removeAllItemButton = new sap.ui.commons.Button({
            press: removeItemsToListAll
        });
        removeAllItemButton.addStyleClass("tallButton");
        removeAllItemButton.setIcon("images/left_all.jpg");

        function addItemsToList() {
            var childQty = listtoMove();
            if (parseInt(childQty) > 0) {
                if (parseInt(childQty) == (availableListBox.getSelectedItems().length + selectedListBox.getItems().length)) processItems(availableListBox.getSelectedItems());
                else mbox("ERROR", "Lot List", "Cannot allowed More/Less than the Child Quantity(For Multi Select 'ctrl+Select' item))");
            }
        }

        function addItemsToListAll() {
            var childQty = listtoMove();
            if (parseInt(childQty) > 0) {
                if (parseInt(childQty) == (availableListBox.getItems().length + selectedListBox.getItems().length)) processItems(availableListBox.getItems());
                else mbox("ERROR", "Lot List", "Cannot allowed More/Less than the Child Quantity(For Multi Select 'ctrl+Select' item)");
            }
        }

        function removeItemsToListAll() {
            processRemoveItems(selectedListBox.getItems());
        }

        function removeItemsToList() {
            processRemoveItems(selectedListBox.getSelectedItems());
        }

        function processItems(items) {
            var itemString = "";
            for (var index = 0; index < items.length; index++) {
                selectedListBox.addItem(new sap.ui.core.ListItem({
                    text: items[index].getText()
                }));
                availableListBox.removeItem(items[index]);
            }
        }

        function processRemoveItems(items) {
            for (var index = 0; index < items.length; index++) {
                availableListBox.addItem(new sap.ui.core.ListItem({
                    text: items[index].getText()
                }));
                selectedListBox.removeItem(items[index]);
            }
        }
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
                    clearallFields();
                    onSearch(filterValue);
                }
            }
        
        });

        function onSearch(unitNumber) {
            ServerResponse.setText('');
            var viewDataUnitSelf = {};
            viewDataUnitSelf.EntityName = "RuntimeUnitStatus";
            if (unitNumber != null) viewDataUnitSelf.Match = {
                SelfProcessingAllowed: 'FALSE',
                ProcessedAs: unitNumber
            };
            viewDataUnitSelf.Projection = {
                UnitKey: {
                    UnitKey: true,
                    OrderItemObj: {
                        Quantity: true
                    },
                    UnitNumber: true
                }
            };
            viewDataUnitSelf.schemaName = schemaPackName;
            viewDataUnitSelf.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewDataUnitSelf),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalueUnitSelf) {
                    if (unitDatavalueUnitSelf.length > 0) {
                        plannedqtyTF.setValue(unitDatavalueUnitSelf[0].UnitKey.OrderItemObj.Quantity);
                        consumedCols = {
                            "cols": [{
                                "ColumnName": "Serialized_LotNumber",
                                "BindingAttribute": "UnitKey/UnitNumber",
                                "width": "130px"
                            }, {
                                "ColumnName": "Serialized_ChildLotNumber",
                                "BindingAttribute": "ChildLotNumber",
                                "width": "140px"
                            }, {
                                "ColumnName": "ChildSequence",
                                "BindingAttribute": "ChildSequence",
                                "width": "50px"
                            }, {
                                "ColumnName": "SplitLevel",
                                "BindingAttribute": "SplitLevel",
                                "width": "50px"
                            }, {
                                "ColumnName": "MergedWithParent",
                                "BindingAttribute": "MergedWithParent",
                                "width": "130px"
                            }, {
                                "ColumnName": "LotQuantity",
                                "BindingAttribute": "LotQuantity",
                                "width": "70px"
                            }, {
                                "ColumnName": "Ancestor",
                                "BindingAttribute": "Ancestor",
                                "width": "130px"
                            }, {
                                "ColumnName": "SplitAtOperation",
                                "BindingAttribute": "SplitAtOperation",
                                "width": "130px"
                            }, {
                                "ColumnName": "MergedAtOperation",
                                "BindingAttribute": "MergedAtOperation",
                                "width": "70px"
                            }, {
                                "ColumnName": "EqualSplit",
                                "BindingAttribute": "EqualSplit",
                                "width": "70px"
                            }, ]
                        };
                        var viewDataUnitSerialized = {};
                        viewDataUnitSerialized.EntityName = "LotSerializationStatus";
                        viewDataUnitSerialized.Match = {
                            Ancient: unitNumber
                        };
                        viewDataUnitSerialized.Projection = {
                            UnitKey: {
                                UnitKey: true
                            },
                            LotNumber: true
                        };
                        viewDataUnitSerialized.schemaName = schemaPackName;
                        viewDataUnitSerialized.cdsName    = cdsName;
                        
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewDataUnitSerialized),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(unitDatavalueUnitSerialized) {
                                if (unitDatavalueUnitSerialized.length > 0) {
                                    lotsvalueData(unitNumber);
                                    for (var index = 0; index < unitDatavalueUnitSerialized.length; index++) {
                                        var SerializedLotNumber = unitDatavalueUnitSerialized[index].UnitKey.UnitKey;
                                        if (unitDatavalueUnitSelf.length > 0) {
                                            for (var index1 = 0; index1 < unitDatavalueUnitSelf.length; index1++) {
                                                if (unitDatavalueUnitSelf[index1].UnitKey.UnitKey == SerializedLotNumber) unitDatavalueUnitSelf.splice(index1, 1);
                                            }
                                        }
                                    }
                                    for (var i = 0; i < unitDatavalueUnitSelf.length; i++) availableListBox.addItem(new sap.ui.core.ListItem({
                                        text: unitDatavalueUnitSelf[i].UnitKey.UnitNumber
                                    }));
                                } else {
                                    lotsvalueData(unitNumber);
                                    for (var i = 0; i < unitDatavalueUnitSelf.length; i++) availableListBox.addItem(new sap.ui.core.ListItem({
                                        text: unitDatavalueUnitSelf[i].UnitKey.UnitNumber
                                    }));
                                }
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) 
                                	ServerResponse.setText(JSON.stringify(response.responseText));
                                else ServerResponse.setText("Invalid Service Name");
                            }
                        });
                        Lotflag = true;
                        listBoxLayout.setVisible(true);
                    } else {
                        Lotflag = false;
                        listBoxLayout.setVisible(false);
                        var viewDataUnit = {};
                        if (unitNumber.split("_").length > 1) {
                            lotsvalueData(unitNumber);
                        } else {
                            //lotsvalueData(unitNumber);
                            viewDataUnit.EntityName = "RuntimeUnitStatus";
                            if (unitNumber != null) viewDataUnit.Match = {
                                UnitKey: {
                                    UnitNumber: unitNumber
                                }
                            };
                            viewDataUnit.Projection = {
                                UnitKey: {
                                    OrderItemObj: {
                                        Quantity: true
                                    }
                                }
                            };
                            viewDataUnit.schemaName = schemaPackName;
                            viewDataUnit.cdsName    = cdsName;
                            
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(viewDataUnit),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(unitDatavalueUnit) {
                                    if (unitDatavalueUnit != null && unitDatavalueUnit != '' && unitDatavalueUnit != undefined) {
                                        plannedqtyTF.setValue(unitDatavalueUnit[0].UnitKey.OrderItemObj.Quantity);
                                        lotsvalueData(unitNumber);
                                    } else ServerResponse.setText("Invalid Unit Number");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) 
                                    	ServerResponse.setText(JSON.stringify(response.responseText));
                                    else ServerResponse.setText("Invalid Service Name");
                                }
                            });
                        }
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
        equalSplitLabel = new sap.ui.commons.Label({
            text: "Equal Split:"
        });
        equalSplitCB = new sap.ui.commons.CheckBox({
            tooltip: "Equal Split",
            change: function() {
                if (this.getChecked()) {
                    addItemsButton.setEnabled(false);
                    addAllItemsButton.setEnabled(false);
                    removeItemButton.setEnabled(false);
                    removeAllItemButton.setEnabled(false);
                    if (Lotflag == true) {
                        noOfChildTF.setEditable(true);
                        childQtyTF.setEditable(false);
                        childQtyTF.setValue("");
                        processItems(availableListBox.getItems());
                    } else {
                        noOfChildTF.setValue("");
                        childQtyTF.setValue("");
                        noOfChildTF.setEditable(true);
                        childQtyTF.setEditable(false);
                    }
                } else {
                    if (Lotflag == true) {
                        processRemoveItems(selectedListBox.getItems());
                    }
                    addItemsButton.setEnabled(true);
                    addAllItemsButton.setEnabled(true);
                    removeItemButton.setEnabled(true);
                    removeAllItemButton.setEnabled(true);
                    noOfChildTF.setValue("");
                    childQtyTF.setValue("");
                    noOfChildTF.setEditable(false);
                    childQtyTF.setEditable(true);
                };
            }
        });
        noOfChildLabel = new sap.ui.commons.Label({
            text: "No Of Children:"
        });
        noOfChildTF = new sap.ui.commons.TextField({
            tooltip: "No Of Child",
            editable: false,
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_205_FLOAT) && !currentValue.match(ValidationRegex.ATA_202_NUMERIC)) {
                    noofchildQuantityFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Child Qtys", "No of Child Qty Should Always Integer or Float");
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    noofchildQuantityFlag = true;
                }
            }
        });
        plannedqtyLabel = new sap.ui.commons.Label({
            text: "Planned Qty:"
        });
        plannedqtyTF = new sap.ui.commons.TextField({
            tooltip: "Planned Qty",
            editable: false
        });
        remaingQtyLabel = new sap.ui.commons.Label({
            text: "Remaining Qty:"
        });
        remaingQtyTF = new sap.ui.commons.TextField({
            tooltip: "Remaining Qty",
            editable: false
        });
        childQtyLabel = new sap.ui.commons.Label({
            text: "Child Qty:"
        });
        childQtyTF = new sap.ui.commons.TextField({
            tooltip: "Child Qty",
            editable: true,
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_205_FLOAT) && !currentValue.match(ValidationRegex.ATA_202_NUMERIC)) {
                    childQuantityFlag = false;
                    mbox("ERROR", "Child Qtys", "No of Child Qty Should Always Integer or Float");
                    this.setValueState(sap.ui.core.ValueState.Error);
                } else {
                    childQuantityFlag = true;
                    this.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var childQtyLabel1 = new sap.ui.commons.Label();
        splitQty = new sap.ui.commons.Button({
            text: "Split",
            editable: true,
            press: splitQuantity
        });
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        lotsContentDataTable = new sap.ui.table.DataTable({
            selectionMode: sap.ui.table.SelectionMode.Single,
            title: "Lot Splits",
        });
        lotsContentDataTable.setWidth("1069px");
        listBoxLayout.setVisible(false);
        var fromWorkflowLabel = new sap.ui.commons.Label({
            text: "Workflow Name :"
        });
        var fromWorkflowDB = new sap.ui.commons.DropdownBox();
        var fromWorkflowStepLabel = new sap.ui.commons.Label({
            text: "WorkflowStep Name :"
        });
        var fromWorkflowStepDB = new sap.ui.commons.DropdownBox();
        var toProductionButton = new sap.ui.commons.Button({
            text: "Assign_To_Inherit",
            press: updatetheWorkflow
        });
        toProductionButton.setEnabled(false);
        fromWorkflowDB.setEnabled(false);
        fromWorkflowStepDB.setEnabled(false);

        function updatetheWorkflow() {
            var workFlow = fromWorkflowDB.getValue();
            var workFlowStep = fromWorkflowStepDB.getValue();
            var viewData = {};
            viewData.workFlow = workFlow;
            viewData.workFlowStep = workFlowStep;
            viewData.Ancestor_Value = Ancestor_Value;
            viewData.ChildLotNumber_Value = ChildLotNumber_Value;
            
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            if (workFlowStep != null && workFlowStep != '') {
                if (ChildLotNumber_Value == null || ChildLotNumber_Value == '') {
                    ServerResponse.setText("Please Select the Row to Inherit");
                } else {
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateforInheritWorkflow.xsjs",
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
                            ServerResponse.setText(data);
                            toProductionButton.setEnabled(false);
                            fromWorkflowDB.setEnabled(false);
                            fromWorkflowStepDB.setEnabled(false);
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1)
                            	ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        }
                    });
                }
            } else {
                ServerResponse.setText("Please Select Work Flow Step");
            }
        }
        fromWorkflowDB.attachChange(function() {
            var workFlowNameValue = fromWorkflowDB.getValue();
            viewData = {};
            viewData.EntityName = "WorkflowStep";
            viewData.Condition = [{
                ColumnName: "WorkflowNameParam.WorkflowName",
                Value: workFlowNameValue,
            }];
            viewData.Projection = {
                SourceName: true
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
                    var workflowStepModel = new sap.ui.model.json.JSONModel();
                    var workflowStepTemplate = new sap.ui.core.ListItem({
                        text: "{WorkflowStepFromPath>SourceName}"
                    });
                    workflowStepModel.setData({
                        WorkflowStepPathRows: data
                    });
                    sap.ui.getCore().setModel(workflowStepModel, "WorkflowStepFromPath");
                    fromWorkflowStepDB.bindItems("WorkflowStepFromPath>/WorkflowStepPathRows", workflowStepTemplate);
                },
            });
        });
        lotsContentDataTable.attachRowSelect(function(event) {
            toProductionButton.setEnabled(true);
            fromWorkflowDB.setEnabled(true);
            fromWorkflowStepDB.setEnabled(true);
            var selectedRowIndex = event.getParameter("rowContext");
            var data = lotsContentDataTable.getModel();
            Ancestor_Value = data.getProperty("Ancestor", selectedRowIndex);
            ChildLotNumber_Value = data.getProperty("ChildLotNumber", selectedRowIndex);
            viewData = {};
            viewData.EntityName = "Workflow";
            viewData.Projection = {
                WorkflowName: true
            };
            viewData.OrderBy = [{
                ColumnName: "WorkflowName",
                Desc: false
            }];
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
                    var workflowNameModel = new sap.ui.model.json.JSONModel();
                    var workflowNameTemplate = new sap.ui.core.ListItem({
                        text: "{WorkflowNamePath>WorkflowName}"
                    });
                    workflowNameModel.setData({
                        WorkflowNamePathRows: data
                    });
                    sap.ui.getCore().setModel(workflowNameModel, "WorkflowNamePath");
                    fromWorkflowDB.bindItems("WorkflowNamePath>/WorkflowNamePathRows", workflowNameTemplate);
                    if (data != null && data.length > 0) {
                        fromWorkflowDB.setValue(data[0].WorkflowName);
                        try {
                            fromWorkflowDB.fireChange(fromWorkflowDB.getValue());
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                },
            });
        });

        function clearallFields() {
            plannedqtyTF.setValue("");
            remaingQtyTF.setValue("");
            noOfChildTF.setValue("");
            childQtyTF.setValue("");
            noOfChildTF.setEditable(false);
            childQtyTF.setEditable(true);
            equalSplitCB.setChecked(false);
            availableListBox.removeAllItems();
            selectedListBox.removeAllItems();
            lotsContentDataTable.destroyNoData();
            lotsContentDataTable.clearSelection();
            lotModel.setData('');
            lotsContentDataTable.setModel(lotModel);
            toProductionButton.setEnabled(false);
            fromWorkflowDB.setEnabled(false);
            fromWorkflowStepDB.setEnabled(false);
            addItemsButton.setEnabled(true);
            addAllItemsButton.setEnabled(true);
            removeItemButton.setEnabled(true);
            removeAllItemButton.setEnabled(true);
        }

        function lotsvalueData(unitNumber) {
            lotsContentDataTable.destroyNoData();
            lotsContentDataTable.clearSelection();
            var viewData = {};
            viewData.EntityName = "LotContents";
            if (unitNumber != null)
                if (unitNumber.split("_").length > 1) viewData.Match = {
                    UnitKey: {
                        UnitNumber: unitNumber
                    },
                    MergedWithParent: 'FALSE'
                };
                else viewData.Match = {
                    Ancestor: unitNumber,
                    MergedWithParent: 'FALSE'
                };
            viewData.Projection = {
                UnitKey: {
                    UnitNumber: true,
                    OrderItemObj: {
                        Quantity: true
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
                    console.log("unitDatavalue", unitDatavalue);
                    if (unitDatavalue.length > 0) {
                        var remainingQty = 0;
                        if (unitNumber.split("_").length > 1) {
                            plannedqtyTF.setValue(unitDatavalue[0].UnitKey.OrderItemObj.Quantity);
                            for (var i = 0; i < unitDatavalue.length; i++) remainingQty = parseFloat(remainingQty) + parseFloat(unitDatavalue[i].LotQuantity);
                        } else {
                        
                            remainingQty = getRemainingQty(unitNumber);
                        }
                        remaingQtyTF.setValue(remainingQty);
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
                    } else {
                        if (unitNumber.split("_").length > 2) 
                        	ServerResponse.setText("Serialized Lot Cannot Split More than One Level");
                        else {
                            var viewData = {};
                            viewData.EntityName = "RuntimeUnitStatus";
                            viewData.Match = {
                                UnitKey: {
                                    UnitNumber: unitNumber
                                },
                                Status: "UNIT_STARTED"
                            };
                            viewData.Projection = {
                                QtyStarted: true,
                                QtyCreated: true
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
                                        ServerResponse.setText("Lot Not Yet Started On Operation--" + CONTEXT_OBJECT.OperationName);
                                    } else {
                                        remaingQtyTF.setValue(unitDatavalue[0].QtyStarted);
                                        if (unitNumber.split("_").length > 1) 
                                        	ServerResponse.setText("Please Enter the Valid Lot Number");
                                        else ServerResponse.setText("Remaining qty available, You Can Split");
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

        function listtoMove() {
            var quantitySplit = 0;
            if (equalSplitCB.getChecked()) {
                if (parseInt(noOfChildTF.getValue()) <= 0 || noOfChildTF.getValue() == null || noOfChildTF.getValue() == '') mbox("ERROR", "No Of Child", ValidationMessages.ATA_0016_EMPTY + "OR Zero");
                else quantitySplit = noOfChildTF.getValue();
            } else {
                if (parseInt(childQtyTF.getValue()) <= 0 || childQtyTF.getValue() == null || childQtyTF.getValue() == '') mbox("ERROR", "Child Qty", ValidationMessages.ATA_0016_EMPTY + "OR Zero");
                else quantitySplit = childQtyTF.getValue();
            }
            return quantitySplit;
        }

        function inputField() {
            console.log("Child Qty", Lotflag);
            if (unitNumberTF.getValue() == '' || unitNumberTF.getValue() == null) {
                mbox("ERROR", "Lot/Unit Number", ValidationMessages.ATA_0016_EMPTY + "OR Zero");
                return false;
            } else if (equalSplitCB.getChecked()) {
                if (noOfChildTF.getValue() == '' || noOfChildTF.getValue() <= 0) {
                    noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "No Of Child", ValidationMessages.ATA_0016_EMPTY + "OR Zero");
                    return false;
                } else if (parseFloat(remaingQtyTF.getValue()) <= 0) {
                    remaingQtyTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Remaining Qty", "Not Be a Less than are equal to Zero");
                    return false;
                } else if (Lotflag == true) {
                    if ((remaingQtyTF.getValue() % noOfChildTF.getValue()) != 0) {
                        mbox("ERROR", "Child Qtys", "Equal Split Cannot Allowed On Entered Child Qty");
                        return false;
                    } else if (parseInt(remaingQtyTF.getValue()) != selectedListBox.getItems().length) {
                        mbox("ERROR", "Equal Split", "Selected ListBox Must Equal to Remaining Qty");
                        return false;
                    }
                } else if (noofchildQuantityFlag == false) {
                    mbox("ERROR", "Child Qtys", "No of Child Qty Should Always Integer or Float");
                    return false;
                } else noOfChildTF.setValueState(sap.ui.core.ValueState.Success);
            } else if (!equalSplitCB.getChecked()) {
                if (childQtyTF.getValue() == '' || parseFloat(childQtyTF.getValue()) <= 0) {
                    childQtyTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Child Qty", ValidationMessages.ATA_0016_EMPTY);
                    console.log("in1");
                    return false;
                } else if (parseFloat(remaingQtyTF.getValue()) <= 0) {
                    remaingQtyTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Remaining Qty", "Not Be a Less than are equal to Zero");
                    return false;
                } else if (parseFloat(remaingQtyTF.getValue()) <= parseFloat(childQtyTF.getValue())) {
                    console.log("in");
                    childQtyTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Child Qty", "Less than Remaining Qty");
                    return false;
                } else if (Lotflag == true) {
                    if (selectedListBox.getItems().length != parseFloat(childQtyTF.getValue())) {
                        mbox("ERROR", "Child Qtys", "Child Qty Should Always Equal to Selected ListItems");
                        return false;
                    }
                } else if (childQuantityFlag == false) {
                    mbox("ERROR", "Child Qtys", "Child Qty Should Always Integer or Float");
                    return false;
                } else childQtyTF.setValueState(sap.ui.core.ValueState.Success);
            }
            splitQty.setEnabled(true);
            return true;
        }

        function splitQuantity() {
            ServerResponse.setText("");
            splitQty.setEnabled(false);
            if (inputField()) {
                ServerResponse.setText("Lot Split is on Processing....");
                var viewData = {};
                var SplitLevel = unitNumberTF.getValue().split("_");
                viewData.EntityName = "RuntimeUnitStatus";
                viewData.Match = {
                    UnitKey: {
                        UnitNumber: unitNumberTF.getValue()
                    },
                    Status: "UNIT_STARTED"
                };
                viewData.Projection = {
                    UnitKey: {
                        UnitKey: true,
                        UnitNumber: true,
                        PartKey: {
                            UOM: true
                        }
                    }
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
                        splitQty.setEnabled(true);
                        removeItemButton.setEnabled(true);
                        removeAllItemButton.setEnabled(true);
                        if (unitDatavalue == null || unitDatavalue == '') 
                        	ServerResponse.setText("Lot Not Yet Started On Operation" + CONTEXT_OBJECT.OperationName);
                        else {
                            if (unitDatavalue[0].UnitKey.PartKey.UOM != "EACH") {
                                var lotsData = {};
                                var createJSONData = {};
                                if (equalSplitCB.getChecked()) {
                                    lotsData.equalSplit = true;
                                    lotsData.childQty = noOfChildTF.getValue();
                                } else {
                                    lotsData.equalSplit = false;
                                    lotsData.childQty = childQtyTF.getValue();
                                }
                                lotsData.OperationName = CONTEXT_OBJECT.OperationName;
                                lotsData.ContextId = CONTEXT_OBJECT.ContextId;
                                lotsData.UnitKey = unitDatavalue[0].UnitKey.UnitKey;
                                lotsData.UnitNumber = unitDatavalue[0].UnitKey.UnitNumber;
                                lotsData.PlannedQty = remaingQtyTF.getValue();
                                lotsData.SplitLevel = SplitLevel.length;
                                if (SplitLevel.length < 3) {
                                    var listValues = [];
                                    lotsData.Lotflag = Lotflag;
                                    if (Lotflag == true) {
                                        var selectedListvalues = selectedListBox.getItems();
                                        for (var j = 0; j < selectedListvalues.length; j++) listValues[listValues.length] = selectedListvalues[j].getText();
                                        lotsData.UnitList = listValues;
                                    }
                                    createJSONData.JSONEntityData = lotsData;
                                    createJSONData.schemaName = schemaPackName;
                                    createJSONData.cdsName    = cdsName;
                                    
                                    $.ajax({
                                        type: "POST",
                                        url: "/"+schemaPackName+"/xsds/shopfloor/LotSplits.xsjs",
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
                                            splitQty.setEnabled(true);
                                            selectedListBox.removeAllItems();
                                            lotsvalueData(unitNumberTF.getValue());
                                        },
                                        error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) 
                                            	ServerResponse.setText(JSON.stringify(response.responseText));
                                            else ServerResponse.setText("Invalid Service Name");
                                        },
                                    });
                                } else ServerResponse.setText("You Cannot Split More Than Two Child Per Lot");
                            } else ServerResponse.setText("Quantity Cannot splitted with on UOM:" + unitDatavalue[0].PartKey.UOM);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    }
                });
            } else splitQty.setEnabled(true);
        }
        function getRemainingQty(unitNumber) {
            var remainingqty = "";
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNumber
                },
                Status: "UNIT_STARTED"
            };
            viewData.Projection = {
                QtyStarted: true,
                QtyCreated: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                async: false,
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue) {
                    remainingqty = unitDatavalue[0].QtyStarted
                  
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            return remainingqty;
        }
        var layout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '320px',
            columns: 2,
            widths: ['160px', '160px']
        });
        var conetentMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        conetentMLC.setColSpan(2);
        layout1.createRow(unitNumberLabel, unitNumberTF);
        layout1.createRow(plannedqtyLabel, plannedqtyTF);
        layout1.createRow(remaingQtyLabel, remaingQtyTF);
        layout1.createRow(equalSplitLabel, equalSplitCB);
        layout1.createRow(noOfChildLabel, noOfChildTF);
        layout1.createRow(childQtyLabel, childQtyTF);
        layout1.createRow(childQtyLabel1, splitQty);
        conetentMLC.addContent(layout1);
        var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        availableListBoxMLC.setRowSpan(4);
        availableListBoxMLC.addContent(availableListBox);
        selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC.setRowSpan(4);
        selectedListBoxMLC.addContent(selectedListBox);
        listBoxLayout.createRow(availableListBoxMLC, addItemsButton, selectedListBoxMLC);
        listBoxLayout.createRow(addAllItemsButton);
        listBoxLayout.createRow(removeItemButton);
        listBoxLayout.createRow(removeAllItemButton);
        listBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        listBoxMLC.setColSpan(3);
        listBoxMLC.addContent(listBoxLayout);
        lotsLayout.createRow(conetentMLC, listBoxMLC);
        var conetentInMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        conetentInMLC.setColSpan(3);
        mergeLayout.createRow(fromWorkflowLabel, fromWorkflowDB);
        mergeLayout.createRow(fromWorkflowStepLabel, fromWorkflowStepDB, toProductionButton);
        conetentInMLC.addContent(mergeLayout);
        lotsLayout.createRow(conetentInMLC);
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