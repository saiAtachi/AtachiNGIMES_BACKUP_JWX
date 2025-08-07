sap.ui.jsview("com.atachi.base.designer.Task.Task_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.Task.Task_modification";
    },
    createContent: function(oController) {
        var TaskNameCombo = null;
        var TaskNameComboLabel = null;
        var Description = null;
        var descriptionTF = null;
        var ProjectCombo = null;
        var taskTypeLabel = null;
        var taskTypeCombo = null;
        var taskLabel = null;
        var taskCombo = null;
        var createBomItemButton = null;
        var deleteTaskButton = null;
        var TaskFlag = null;
        TaskFlag = false;
        var descriptionTFFlag = null;
        descriptionTFFlag = false;
        createBomItemComponents();
        setLayouts();
        var bmritemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 4,
            widths: ['170px', '170px', '170px', '170px']
        });

        function getProjects() {
         
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Project";
            oAttributeMapData.Condition = [{
                ColumnName: "ProjectName",
                Value: selectedTaskType
            }];
            oAttributeMapData.Projection = {
                ProjectName: true,
            };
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
                    console.log("data length isssssssssss" + data.length);
                    if (data != null && data.length != undefined) {
                        for (var i = 0; i < data.length; i++) {
                            ProjectCombo.addItem(new sap.ui.core.ListItem({
                                text: data[i].ProjectName
                            }));
                        }
                    }
                }
            });
        }
        
        function loadprojects() {
            var customerget = {};
            customerget.EntityName = "Project";
            customerget.Projection = {
                ProjectName: true
            };
            
            customerget.schemaName = schemaPackName;
            customerget.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(customerget),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != null && data.length !== 1) {
                        for (var i = 0; i < data.length; i++) {
                            if (data[i].ProjectName != "") {
                                ProjectCombo.addItem(new sap.ui.core.ListItem({
                                    text: data[i].ProjectName
                                }));
                            }
                        }
                    }
                }
            });
        }

        function tasknames(taskname) {
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Task";
            oAttributeMapData.Condition = [{
                ColumnName: "TaskName",
                Value: taskname
            }];
            oAttributeMapData.Projection = {
                ProjectName: {
                    ProjectName: true
                },
                Description: true,
                Type: true,
                Parent: true,
            };
            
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
                    if (data != null && data != "" && data.length != undefined) {
                        console.log("in if case");
                        if (data[0].Description != '' && data[0].Description != null) {
                            descriptionTF.setValue(data[0].Description);
                            descriptionTFFlag = true;
                        }
                        taskCombo.removeAllItems();
                        taskTypeCombo.setValue(data[0].Type);
                        console.log(data[0].Type);
                        var oItem3 = new sap.ui.core.ListItem();
                        oItem3.setText(data[0].Parent);
                        taskCombo.addItem(oItem3);
                        taskCombo.setValue(data[0].Parent);
                        console.log(data[0].Parent);
                     
                        ProjectCombo.setValue(data[0].ProjectName.ProjectName);
                        console.log(data[0].ProjectName.ProjectName);
                    } else {
                        console.log("in else");
                        descriptionTF.setValue("");
                        loadprojects();
                        taskTypeCombo.setValue("Parent");
                        taskCombo.setValue("Self");
                    }
                }
            });
        }
        // this function is use to create components of bom item.
        function createBomItemComponents() {
            TaskNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    var currentValue = this.getValue();
                    TaskFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Task Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        TaskFlag = true;
                        tasknames(currentValue);
                    }
                }
            });
            TaskNameCombo.setPlaceholder("Enter BomItem");
            TaskNameCombo.setTooltip("This field should be Alphabet or Numeric");
            TaskNameCombo.setEditable(true);
            TaskNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctBomItems>BomItemName}"
            });
            TaskNameComboLabel = new sap.ui.commons.Label({
                text: "enter taskname :",
                required: true,
                labelFor: "TaskNameCombo"
            });
            if (objectKeyGlobal != "Task") {
                console.log("in if");
                TaskNameCombo.setValue(objectKeyGlobal);
                try {
                    TaskNameCombo.fireChange();
                } catch (exception) {
                    console.log("Ignore this Message=" + exception.message);
                }
                ENTITY_BASED_KEY = {
                    TaskName: objectKeyGlobal
                };
            } else {
                console.log("Ignore this Message=else");
                TaskNameCombo.setValue("Tas");
            }
            taskTypeLabel = new sap.ui.commons.Label({
                text: "Select Task Type :",
                required: true,
                labelFor: "taskTypeCombo"
            });
            taskTypeCombo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            taskTypeCombo.setPlaceholder("Select Task Type");
            var oItem1 = new sap.ui.core.ListItem();
            oItem1.setText("Parent");
            taskTypeCombo.addItem(oItem1);
            var oItem1 = new sap.ui.core.ListItem();
            oItem1.setText("Sub");
            taskTypeCombo.addItem(oItem1);
            taskLabel = new sap.ui.commons.Label({
                text: "Select Task:",
                required: true,
                labelFor: "taskCombo"
            });
            taskCombo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8,
                change: function() {
                    selectedTask = taskCombo.getValue();
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "Task";
                    oAttributeMapData.Condition = [{
                        ColumnName: "TaskName",
                        Value: selectedTask
                    }];
                    oAttributeMapData.Projection = {
                        ProjectName: {
                            ProjectName: true
                        }
                    };
                    oAttributeMapData.schemaName = schemaPackName;
                    oAttributeMapData.cdsName    = cdsName
                    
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
                            ProjectCombo.removeAllItems();
                            if (data != null && data.length != undefined) {
                                for (var i = 0; i < data.length; i++) {
                                    if (data[i].ProjectName.ProjectName != "") {
                                        ProjectCombo.addItem(new sap.ui.core.ListItem({
                                            text: data[i].ProjectName.ProjectName
                                        }));
                                    }
                                }
                            }
                        }
                    });
                }
            });
            var oItem1 = new sap.ui.core.ListItem();
            oItem1.setText("Self");
            taskCombo.addItem(oItem1);
            taskCombo.setPlaceholder("Select Task");
            customerlbl = new sap.ui.commons.Label({
                text: "Select Project :",
                required: true,
                labelFor: "ProjectCombo"
            });
            ProjectCombo = new sap.ui.commons.DropdownBox();
            ProjectCombo.setEditable(true);
            ProjectCombo.setTooltip("Select Project");
            var selectedTaskType = null;
            taskTypeCombo.attachChange(function() {
                selectedTaskType = taskTypeCombo.getValue();
                if (selectedTaskType == "Parent") {
                    taskCombo.removeAllItems();
                    var oItem1 = new sap.ui.core.ListItem();
                    oItem1.setText("Self");
                    taskCombo.addItem(oItem1);
                    ProjectCombo.setEditable(true);
                    loadprojects();
                } else {
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "Task";
                    oAttributeMapData.Condition = [{
                        ColumnName: "Type",
                        Value: "Parent"
                    }];
                    oAttributeMapData.Projection = {
                        TaskName: true,
                        ProjectName: {
                            ProjectName: true
                        }
                    };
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
                            console.log("data length isssssssssss" + data.length);
                            taskCombo.removeAllItems();
                            if (data != null && data.length != undefined) {
                                for (var i = 0; i < data.length; i++) {
                                    if (data[i].TaskName != "") {
                                        taskCombo.addItem(new sap.ui.core.ListItem({
                                            text: data[i].TaskName
                                        }));
                                    }
                                }
                            }
                        }
                    });
                }
            });
            ProjectCombo.removeAllItems();
            //alert(taskCombo.getSelectedItemId());
            ProjectCombo.setValue(taskCombo.getSelectedItemId());
            ProjectCombo.setEditable(true);
            Description = new sap.ui.commons.Label({
                text: "Enter description :",
                required: true,
                labelFor: "descriptionTF"
            });
            descriptionTF = new sap.ui.commons.TextArea({
                change: function() {
                    descriptionTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        descriptionTFFlag = true;
                    }
                }
            });
            createBomItemButton = new sap.ui.commons.Button({
                text: "Add / Modify Task",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createBomItem
            });
            deleteTaskButton = new sap.ui.commons.Button({
                text: "Remove Task",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteTask
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }

        function clearFields() {
            bomIdCombo.removeAllItems();
            partIdCombo.removeAllItems();
            workflowIdCombo.removeAllItems();
            alternatePartIdCombo.removeAllItems();
            workflowStepIdCombo.removeAllItems();
        }
        // this field is use to verify input field
        function verifyInputField() {
            if (!TaskFlag || TaskNameCombo.getValue() == '') {
                TaskNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Task Name", "Task Name must not be Empty");
                return false;
            }
            if (!descriptionTFFlag || descriptionTF.getValue() == '') {
                descriptionTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "description", "description  must not be Empty");
                return false;
            }
    
            return true;
        }
        // this fnction is use to create bom item
        function createBomItem() {
            if (verifyInputField()) {
                var createJSONData = {};
                var data = {};
                var oJSONEntityData3 = {
                    SubEntity: "Project",
                    Key: {
                        ProjectName: ProjectCombo.getValue()
                    }
                };
                var TaskName = TaskNameCombo.getValue().trim();
                var oJSONEntityData = {};
                objectKeyGlobal = TaskName;
                oJSONEntityData.TaskName = TaskName;
                oJSONEntityData.Description = descriptionTF.getValue();
                oJSONEntityData.Type = taskTypeCombo.getValue();
                oJSONEntityData.Parent = taskCombo.getValue();
                oJSONEntityData.ProjectName = oJSONEntityData3;
              
                createJSONData.EntityName = "Task";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = oJSONEntityData;
                createJSONData.KeyData = {
                    TaskName: TaskName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/AddOrUpdateTasks.xsjs",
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
                        refreshBomItemNode();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        }
        // this function is use to delete bom item
        function deleteTask() {
            var deleteJSONData = {};
            var TaskName = TaskNameCombo.getValue();
            objectKeyGlobal = TaskName;
            if (verifyInputField()) {
                deleteJSONData.EntityName = "Task";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    TaskName: TaskName
                };
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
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
                        ServerResponse.setText("Object successfully Deleted");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        }
        // this function is use to refresh bom item node.
        function refreshBomItemNode() {
            var viewData = {};
            viewData.EntityName = "Task";
            viewData.Taskion = {
                TaskName: true
            };
            viewData.OrderBy = [{
                ColumnName: "TaskName",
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
                success: function(response) {
                    console.log("Result==>", response);
                    var TaskModel = new sap.ui.model.json.JSONModel();
                    TaskModel.setData({
                        TaskRows: response
                    });
                    sap.ui.getCore().setModel(TaskModel, "TaskModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of bom item ui
        function setLayouts() {
            bomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '160px', '140px', '50px']
            });
            loadprojects();
            bomItemModificationLayout.createRow(TaskNameComboLabel, TaskNameCombo);
            bomItemModificationLayout.createRow(Description, descriptionTF);
            bomItemModificationLayout.createRow(taskTypeLabel, taskTypeCombo);
            bomItemModificationLayout.createRow(taskLabel, taskCombo);
            bomItemModificationLayout.createRow(customerlbl, ProjectCombo);
        
            bomItemModificationLayout.createRow(createBomItemButton, deleteTaskButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bomItemModificationLayout.createRow(serverResponseMLC);
        }
        return bomItemModificationLayout;
    }
});