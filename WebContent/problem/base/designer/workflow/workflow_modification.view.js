sap.ui.jsview("problem.base.designer.workflow.workflow_modification", {
    getControllerName: function() {
        return "problem.base.designer.workflow.workflow_modification";
    },
    createContent: function(oController) {
        var workflowNameCombo = null;
        var workflowNameComboLebel = null;
        var workflowDescLabel = null;
        var workflowDescTF = null;
        var createWorkflowButton = null;
        var deleteWorkflowButton = null;
        var linkedWorkflowLabel = null;
        var linkedWorkflowCombo = null;
        workflowNameFlag = true;
        workflowDescTFFlag = true;
        createWorkflowComponents();
        setLayouts();
        if (objectKeyGlobal != 'Workflow') {
            workflowNameValue = objectKeyGlobal;
            workflowNameCombo.setValue(workflowNameValue);
            try {
                workflowNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                WorkflowName: objectKeyGlobal
            };
        }
        // this function is use to create WorkFlow components.
        function createWorkflowComponents() {
            workflowNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    workflowNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Workflow Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_135_WORKFLOW_WKFW_NAME_MAX_LENGTH) mbox("ERROR", "Workflow Name", ValidationMessages.ATA_0047_WORKFLOW_NAME_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Workflow Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Workflow Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        workflowNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "problem.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            workflowNameCombo.setPlaceholder("Enter Workflow Name");
            workflowNameCombo.setTooltip("This field must be Alpha Numeric");
            workflowNameCombo.setEditable(true);
            workflowNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctWorkflow>WorkflowName}"
            });
            // this variable is use to create label for WorkFlow Name.
            workflowNameComboLebel = new sap.ui.commons.Label({
                text: "Workflow Name:",
                required: true,
                labelFor: "workflowNameCombo"
            });
            // this variable is use to create label for WorkFlow Description.
            workflowDescLabel = new sap.ui.commons.Label({
                text: "Workflow Desc:",
                labelFor: "workflowDescTF"
            });
            linkedWorkflowLabel = new sap.ui.commons.Label({
                text: "Linked Workflow:",
                labelFor: "workflowNameCombo"
            });
            linkedWorkflowCombo = new sap.ui.commons.DropdownBox();
            linkedWorkflowCombo.setEditable(true);
            linkedWorkflowCombo.setTooltip("Select Workflow");
            // this variable is use to create text field for WorkFlow description.
            workflowDescTF = new sap.ui.commons.TextField({
                change: function() {
                    workflowDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Workflow Description", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_136_WORKFLOW_WKFW_DESC_MAX_LENGTH) mbox("ERROR", "Workflow Description", ValidationMessages.ATA_0048_WORKFLOW_DESC_MAX_ERROR);
                    /*else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
					    	   mbox("ERROR","Workflow Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);*/
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Workflow Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        workflowDescTFFlag = true;
                    }
                }
            });
            workflowDescTF.setPlaceholder("Enter Workflow Description");
            workflowDescTF.setTooltip("This field must be Alpha Numeric");
            // Create or modify WorkFlow button
            createWorkflowButton = new sap.ui.commons.Button({
                text: "Add / Modify Workflow",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createWorkflow
            });
            // Delete WorkFlow button
            deleteWorkflowButton = new sap.ui.commons.Button({
                text: "Remove Workflow",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteWorkflow
            });
            // Editor WorkFlow button
            workFlowEditorButton = new sap.ui.commons.Button({
                text: "Workflow Editor",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: openWorkflowEditor
            });
            // Editor WorkFlow button
            workFlowEditorButton1 = new sap.ui.commons.Button({
                text: "Workflow Editor1",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: openWorkflowEditor1
            });
            // this function is use to attach data into work flow name combo box.
            workflowNameCombo.attachChange(function() {
                selectedWorkflowName = workflowNameCombo.getValue();
                console.log("selectedCombo-" + selectedWorkflowName);
                initializeDialogBox();
                initializeDialogBox1();
                setDialogComponents();
                setDialogComponents1();
                singleWorkflowModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Workflow";
                oAttributeMapData.Condition = [{
                    ColumnName: "WorkflowName",
                    Value: selectedWorkflowName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                        if (data.length > 0) {
                            singleWorkflowModel.setData({
                                workflowValues: data[0]
                            });
                            console.log('singleWorkflowModel-' + singleWorkflowModel.getJSON());
                            sap.ui.getCore().setModel(singleWorkflowModel, "singleWorkflowModel");
                            workflowDescTF.bindValue("singleWorkflowModel>/workflowValues/WorkflowDescription");
                            linkedWorkflowCombo.bindValue("singleWorkflowModel>/workflowValues/LinkedWorkflowName");
                            if (data[0].ModificationAllowed === "FALSE") {
                                workFlowEditorButton.detachPress(openWorkflowEditor);
                                workFlowEditorButton.attachPress(openWorkflowEditor1);
                            }
                        } else {
                            workflowDescTF.setValue("");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            });
            // loading WorkFlow
            var oAttributeMapData_Wf = {};
            oAttributeMapData_Wf.EntityName = "Workflow";
            oAttributeMapData_Wf.Condition = {};
            oAttributeMapData_Wf.Projection = {
                WorkflowName: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData_Wf),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != "") {
                        linkedWorkflowCombo.addItem(new sap.ui.core.ListItem({
                            text: "NA",
                            key: "NA"
                        }));
                        for (var i = 0; i < data.length; i++) {
                            if (data[i].WorkflowName != workflowNameCombo.getValue()) {
                                linkedWorkflowCombo.addItem(new sap.ui.core.ListItem({
                                    text: data[i].WorkflowName
                                }));
                            }
                        }
                    } else {
                        linkedWorkflowCombo.addItem(new sap.ui.core.ListItem({
                            text: "NA",
                            key: "NA"
                        }));
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }
        initializeDialogBox();
        initializeDialogBox1();
        setDialogComponents();
        setDialogComponents1();

        function openWorkflowEditor() {
            editorDialog.open();
        }

        function openWorkflowEditor1() {
                editorDialog1.open();
            }
            // this function is use to initialize DialogBox.
        function initializeDialogBox() {
                editorDialog = new sap.ui.commons.Dialog();
                editorDialog.setKeepInWindow(true);
                editorDialog.setModal(false);
                editorDialog.setResizable(true);
                editorDialog.setTitle("Workflow Editor [ " + workflowNameCombo.getValue() + " ] ");
                editorDialog.setWidth("98%");
                editorDialog.setHeight("98%");
                editorDialog.setAutoClose(false);
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog
                });
                var buttonMinimise = new sap.ui.commons.Button({
                    text: "Minimise",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: minimiseDialog
                });
                editorDialog.addButton(buttonMinimise);
                var buttonMaximise = new sap.ui.commons.Button({
                    text: "Maximise",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: maximiseDialog
                });
                editorDialog.addButton(buttonMaximise);
                editorDialog.addButton(buttonClose);
                editorDialog.setDefaultButton(buttonClose);
            }
            // this function is use to initialize DialogBox.
        function initializeDialogBox1() {
                editorDialog1 = new sap.ui.commons.Dialog();
                editorDialog1.setKeepInWindow(true);
                editorDialog1.setModal(false);
                editorDialog1.setResizable(true);
                editorDialog1.setTitle("Workflow Editor [ " + workflowNameCombo.getValue() + " ] - Testing");
                editorDialog1.setWidth("98%");
                editorDialog1.setHeight("98%");
                editorDialog1.setAutoClose(false);
                var buttonClose = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog1
                });
                /*var buttonMinimise = new sap.ui.commons.Button({text: "Minimise",style : sap.ui.commons.ButtonStyle.Accept, press:minimiseDialog1});
		editorDialog1.addButton(buttonMinimise);
		var buttonMaximise = new sap.ui.commons.Button({text: "Maximise", style : sap.ui.commons.ButtonStyle.Accept,press:maximiseDialog1});
		editorDialog1.addButton(buttonMaximise);*/
                editorDialog1.addButton(buttonClose);
                editorDialog1.setDefaultButton(buttonClose);
            }
            // this function is use to close Dialog box.
        function closeDialog(oControlEvent) {
            if (confirm("Save Objects before closing Workflow Editor.")) {
                oControlEvent.getSource().getParent().close();
            }
        }

        function closeDialog1(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
            // this function is use to minimise Dialog.
        function minimiseDialog(oControlEvent) {
            editorDialog.setWidth("20%");
            editorDialog.setHeight("20%");
        }

        function minimiseDialog1(oControlEvent) {
                editorDialog1.setWidth("20%");
                editorDialog1.setHeight("20%");
            }
            // this function is use to maximise Dialog.
        function maximiseDialog(oControlEvent) {
            editorDialog.setWidth("98%");
            editorDialog.setHeight("98%");
        }

        function maximiseDialog1(oControlEvent) {
                editorDialog1.setWidth("98%");
                editorDialog1.setHeight("98%");
            }
            // this function is use to set workflow dailog components. 
        function setDialogComponents() {
            editorDialog.removeAllContent();
            var editorHTML = new sap.ui.core.HTML({
                content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/jsPlumb/dom.html?workflowName=' + workflowNameCombo.getValue() + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
            });
            editorDialog.addContent(editorHTML);
            console.log('Editor created and placed');
        }

        function setDialogComponents1() {
                editorDialog1.removeAllContent();
                var editorHTML1 = new sap.ui.core.HTML({
                    content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/jsPlumb/dom1.html?workflowName=' + workflowNameCombo.getValue() + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
                });
                editorDialog1.addContent(editorHTML1);
                console.log('Editor created and placed');
            }
            // this function is use verify input field 
        function verifyInputField() {
                if (!workflowNameFlag || workflowNameCombo.getValue() == '') {
                    workflowNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "WorkFlow Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!workflowDescTFFlag) {
                    workflowDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
            // this function is use to create or modify work flow
        function createWorkflow() {
                var createJSONData = {};
                var data = {};
                var workflowName = workflowNameCombo.getValue().trim();
                objectKeyGlobal = workflowName;
                if (verifyInputField()) {
                    data.WorkflowName = workflowName;
                    data.WorkflowDescription = workflowDescTF.getValue();
                    console.log("linkedWorkflowCombo.getValue()", linkedWorkflowCombo.getValue());
                    data.LinkedWorkflowName = linkedWorkflowCombo.getValue();
                    createJSONData.EntityName = "Workflow";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        WorkflowName: workflowName
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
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
                            console.log("Result==>", response);
                            ServerResponse.setText(JSON.stringify(response));
                            refreshWorkflow();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
            // this function is use to delete work flow
        function deleteWorkflow() {
                var deleteJSONData = {};
                var workflowName = workflowNameCombo.getValue();
                objectKeyGlobal = workflowName;
                deleteJSONData.EntityName = "Workflow";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    WorkflowName: workflowName
                };
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        ////----Workflow Details deletion code --------////////
                        var viewFilterData = {};
                        viewFilterData.EntityName = "WorkflowDetails";
                        viewFilterData.Condition = [{
                            ColumnName: "WorkflowName",
                            Value: workflowName
                        }];
                        viewFilterData.Projection = {
                            SourceOperationName: true,
                            TargetOperationName: true
                        };
                        viewFilterData.schemaName = schemaPackName;
                        viewFilterData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                                for (var i = 0; i < data.length; i++) {
                                    var deleteJSONData = {};
                                    var workflowName = workflowNameCombo.getValue();
                                    objectKeyGlobal = workflowName;
                                    deleteJSONData.EntityName = "WorkflowDetails";
                                    deleteJSONData.SessionUser = sessionUserId;
                                    deleteJSONData.KeyData = {
                                        WorkflowName: workflowName,
                                        SourceOperationName: data[i].SourceOperationName,
                                        TargetOperationName: data[i].TargetOperationName
                                    };
                                    deleteJSONData.schemaName = schemaPackName;
                                    deleteJSONData.cdsName = cdsName;
                                    ENTITY_BASED_KEY = deleteJSONData.KeyData;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                                        contentType: "application/json",
                                        data: JSON.stringify(deleteJSONData),
                                        dataType: "json",
                                        beforeSend: function(data) {
                                            sap.ui.core.BusyIndicator.show(0);
                                        },
                                        complete: function(data) {
                                            sap.ui.core.BusyIndicator.hide();
                                        },
                                        success: function(response) {
                                            ServerResponse.setText(JSON.stringify(response));
                                        }
                                    });
                                }
                            }
                        });
                        ////----WorkflowStep deletion code----////
                        var viewData = {};
                        viewData.EntityName = "WorkflowStep";
                        viewData.Condition = [{
                            ColumnName: "WorkflowNameParam.WorkflowName",
                            Value: workflowName
                        }];
                        viewData.Projection = {
                            WorkflowId: true
                        };
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                                for (var i = 0; i < data.length; i++) {
                                    var deleteJSONData = {};
                                    var workflowName = workflowNameCombo.getValue();
                                    objectKeyGlobal = workflowName;
                                    deleteJSONData.EntityName = "WorkflowStep";
                                    deleteJSONData.SessionUser = sessionUserId;
                                    deleteJSONData.KeyData = {
                                        WorkflowId: data[i].WorkflowId
                                    };
                                    deleteJSONData.schemaName = schemaPackName;
                                    deleteJSONData.cdsName = cdsName;
                                    ENTITY_BASED_KEY = deleteJSONData.KeyData;
                                    $.ajax({
                                        type: "POST",
                                        url: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                                        contentType: "application/json",
                                        data: JSON.stringify(deleteJSONData),
                                        dataType: "json",
                                        beforeSend: function(data) {
                                            sap.ui.core.BusyIndicator.show(0);
                                        },
                                        complete: function(data) {
                                            sap.ui.core.BusyIndicator.hide();
                                        },
                                        success: function(response) {
                                            //	console.log("Result==>", response);
                                            ServerResponse.setText(JSON.stringify(response));
                                            //refreshWorkflow();
                                            workflowNameCombo.setValue("");
                                            workflowDescTF.setValue("");
                                            linkedWorkflowCombo.setValue("");
                                        }
                                    });
                                }
                            }
                        });
                        refreshWorkflow();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            //this function is use to refresh Work flow
        function refreshWorkflow() {
                var viewData = {};
                viewData.EntityName = "Workflow";
                viewData.Projection = {
                    WorkflowName: true
                };
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                viewData.OrderBy = [{
                    ColumnName: "WorkflowName",
                    Desc: false
                }];
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        var workflowModel = new sap.ui.model.json.JSONModel();
                        workflowModel.setData({
                            workflowRows: response
                        });
                        sap.ui.getCore().setModel(workflowModel, "workflowModel");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this function is use to set layout of work flow ui
        function setLayouts() {
            workflowModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '150px', '150px', '50px']
            });
            workflowModificationLayout.createRow(workflowNameComboLebel, workflowNameCombo);
            workflowModificationLayout.createRow(workflowDescLabel, workflowDescTF);
            workflowModificationLayout.createRow(linkedWorkflowLabel, linkedWorkflowCombo);
            workflowModificationLayout.createRow(createWorkflowButton, deleteWorkflowButton, workFlowEditorButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            workflowModificationLayout.createRow(serverResponseMLC);
            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC1.setColSpan(4);
        }
        return workflowModificationLayout;
    }
});