# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: QApractice.spec.js >> Verify admin module navigation
- Location: tests\QApractice.spec.js:223:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForSelector: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.oxd-input oxd-input--active') to be visible

```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - generic:
    - complementary [ref=f2e4]:
      - navigation "Sidepanel" [ref=f2e5]:
        - generic [ref=f2e6]:
          - link [ref=f2e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=f2e9]
          - text: 
        - generic [ref=f2e10]:
          - generic [ref=f2e11]:
            - generic [ref=f2e12]:
              - textbox "Search" [ref=f2e15]
              - button "" [ref=f2e16] [cursor=pointer]
            - separator [ref=f2e18]
          - list [ref=f2e19]:
            - listitem [ref=f2e20]:
              - link "Admin" [ref=f2e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
            - listitem [ref=f2e25]:
              - link "PIM" [ref=f2e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
            - listitem [ref=f2e41]:
              - link "Leave" [ref=f2e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
            - listitem [ref=f2e46]:
              - link "Time" [ref=f2e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
            - listitem [ref=f2e54]:
              - link "Recruitment" [ref=f2e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
            - listitem [ref=f2e62]:
              - link "My Info" [ref=f2e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
            - listitem [ref=f2e70]:
              - link "Performance" [ref=f2e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
            - listitem [ref=f2e80]:
              - link "Dashboard" [ref=f2e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
            - listitem [ref=f2e85]:
              - link "Directory" [ref=f2e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
            - listitem [ref=f2e90]:
              - link "Maintenance" [ref=f2e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
            - listitem [ref=f2e96]:
              - link "Claim" [ref=f2e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
            - listitem [ref=f2e105]:
              - link "Buzz" [ref=f2e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
    - banner [ref=f2e110]:
      - generic [ref=f2e111]:
        - generic [ref=f2e112]:
          - text: 
          - generic [ref=f2e113]:
            - heading "Admin" [level=6] [ref=f2e114]
            - heading "/ User Management" [level=6] [ref=f2e115]
        - link [ref=f2e117]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=f2e118] [cursor=pointer]
        - list [ref=f2e124]:
          - listitem [ref=f2e125]:
            - generic [ref=f2e126] [cursor=pointer]:
              - img "profile picture" [ref=f2e127]
              - paragraph [ref=f2e128]: John Doe
              - generic [ref=f2e129]: 
      - navigation "Topbar Menu" [ref=f2e131]:
        - list [ref=f2e132]:
          - listitem [ref=f2e133] [cursor=pointer]:
            - generic [ref=f2e134]:
              - text: User Management
              - generic [ref=f2e135]: 
          - listitem [ref=f2e136] [cursor=pointer]:
            - generic [ref=f2e137]:
              - text: Job
              - generic [ref=f2e138]: 
          - listitem [ref=f2e139] [cursor=pointer]:
            - generic [ref=f2e140]:
              - text: Organization
              - generic [ref=f2e141]: 
          - listitem [ref=f2e142] [cursor=pointer]:
            - generic [ref=f2e143]:
              - text: Qualifications
              - generic [ref=f2e144]: 
          - listitem [ref=f2e145] [cursor=pointer]:
            - link "Nationalities" [ref=f2e146]:
              - /url: "#"
          - listitem [ref=f2e147] [cursor=pointer]:
            - link "Corporate Branding" [ref=f2e148]:
              - /url: "#"
          - listitem [ref=f2e149] [cursor=pointer]:
            - generic [ref=f2e150]:
              - text: Configuration
              - generic [ref=f2e151]: 
          - button "" [ref=f2e153] [cursor=pointer]
  - generic [ref=f2e155]:
    - generic [ref=f2e157]:
      - generic [ref=f2e158]:
        - generic [ref=f2e159]:
          - heading "System Users" [level=5] [ref=f2e161]
          - button "" [ref=f2e164] [cursor=pointer]
        - separator [ref=f2e166]
        - generic [ref=f2e168]:
          - generic [ref=f2e170]:
            - generic [ref=f2e172]:
              - generic [ref=f2e173]: Username
              - textbox [ref=f2e176]
            - generic [ref=f2e178]:
              - generic [ref=f2e179]: User Role
              - generic [ref=f2e183] [cursor=pointer]:
                - generic [ref=f2e184]: "-- Select --"
                - generic [ref=f2e185]: 
            - generic [ref=f2e188]:
              - generic [ref=f2e189]: Employee Name
              - textbox "Type for hints..." [ref=f2e194]
            - generic [ref=f2e196]:
              - generic [ref=f2e197]: Status
              - generic [ref=f2e201] [cursor=pointer]:
                - generic [ref=f2e202]: "-- Select --"
                - generic [ref=f2e203]: 
          - separator [ref=f2e205]
          - generic [ref=f2e206]:
            - button "Reset" [ref=f2e207] [cursor=pointer]
            - button "Search" [ref=f2e208] [cursor=pointer]
      - generic [ref=f2e209]:
        - button " Add" [ref=f2e211] [cursor=pointer]:
          - generic [ref=f2e212]: 
          - text: Add
        - generic [ref=f2e213]:
          - separator [ref=f2e214]
          - generic [ref=f2e215]: (138) Records Found
        - table [ref=f2e218]:
          - rowgroup [ref=f2e219]:
            - row [ref=f2e220]:
              - columnheader "" [ref=f2e221]:
                - generic [ref=f2e223] [cursor=pointer]:
                  - checkbox "" [ref=f2e224]
                  - generic [ref=f2e225]: 
              - columnheader "Username " [ref=f2e227]:
                - text: Username
                - generic [ref=f2e228]:
                  - generic [ref=f2e229] [cursor=pointer]: 
                  - text:  
              - columnheader "User Role " [ref=f2e230]:
                - text: User Role
                - generic [ref=f2e231]:
                  - generic [ref=f2e232] [cursor=pointer]: 
                  - text:  
              - columnheader "Employee Name " [ref=f2e233]:
                - text: Employee Name
                - generic [ref=f2e234]:
                  - generic [ref=f2e235] [cursor=pointer]: 
                  - text:  
              - columnheader "Status " [ref=f2e236]:
                - text: Status
                - generic [ref=f2e237]:
                  - generic [ref=f2e238] [cursor=pointer]: 
                  - text:  
              - columnheader "Actions" [ref=f2e239]
          - rowgroup [ref=f2e240]:
            - row [ref=f2e242]:
              - cell "" [ref=f2e243]:
                - generic [ref=f2e247]:
                  - checkbox "" [ref=f2e248]
                  - generic [ref=f2e249]: 
              - cell "Admin" [ref=f2e251]
              - cell "Admin" [ref=f2e253]
              - cell "John Doe" [ref=f2e255]
              - cell "Enabled" [ref=f2e257]
              - cell [ref=f2e259]:
                - generic [ref=f2e260]:
                  - button "" [ref=f2e261] [cursor=pointer]
                  - button "" [ref=f2e263] [cursor=pointer]
            - row [ref=f2e266]:
              - cell "" [ref=f2e267]:
                - generic [ref=f2e270] [cursor=pointer]:
                  - checkbox "" [ref=f2e271]
                  - generic [ref=f2e272]: 
              - cell "adminBeer" [ref=f2e274]
              - cell "Admin" [ref=f2e276]
              - cell "Buck Beer" [ref=f2e278]
              - cell "Enabled" [ref=f2e280]
              - cell [ref=f2e282]:
                - generic [ref=f2e283]:
                  - button "" [ref=f2e284] [cursor=pointer]
                  - button "" [ref=f2e286] [cursor=pointer]
            - row [ref=f2e289]:
              - cell "" [ref=f2e290]:
                - generic [ref=f2e293] [cursor=pointer]:
                  - checkbox "" [ref=f2e294]
                  - generic [ref=f2e295]: 
              - cell "amelia.brown.1796573393090" [ref=f2e297]
              - cell "ESS" [ref=f2e299]
              - cell "A8DCo 010Z" [ref=f2e301]
              - cell "Enabled" [ref=f2e303]
              - cell [ref=f2e305]:
                - generic [ref=f2e306]:
                  - button "" [ref=f2e307] [cursor=pointer]
                  - button "" [ref=f2e309] [cursor=pointer]
            - row [ref=f2e312]:
              - cell "" [ref=f2e313]:
                - generic [ref=f2e316] [cursor=pointer]:
                  - checkbox "" [ref=f2e317]
                  - generic [ref=f2e318]: 
              - cell "Bharani1565" [ref=f2e320]
              - cell "ESS" [ref=f2e322]
              - cell "Bharani c" [ref=f2e324]
              - cell "Enabled" [ref=f2e326]
              - cell [ref=f2e328]:
                - generic [ref=f2e329]:
                  - button "" [ref=f2e330] [cursor=pointer]
                  - button "" [ref=f2e332] [cursor=pointer]
            - row [ref=f2e335]:
              - cell "" [ref=f2e336]:
                - generic [ref=f2e339] [cursor=pointer]:
                  - checkbox "" [ref=f2e340]
                  - generic [ref=f2e341]: 
              - cell "Bharani3106" [ref=f2e343]
              - cell "ESS" [ref=f2e345]
              - cell "Bharani c" [ref=f2e347]
              - cell "Enabled" [ref=f2e349]
              - cell [ref=f2e351]:
                - generic [ref=f2e352]:
                  - button "" [ref=f2e353] [cursor=pointer]
                  - button "" [ref=f2e355] [cursor=pointer]
            - row [ref=f2e358]:
              - cell "" [ref=f2e359]:
                - generic [ref=f2e362] [cursor=pointer]:
                  - checkbox "" [ref=f2e363]
                  - generic [ref=f2e364]: 
              - cell "Bharani4688" [ref=f2e366]
              - cell "ESS" [ref=f2e368]
              - cell "Bharani c" [ref=f2e370]
              - cell "Enabled" [ref=f2e372]
              - cell [ref=f2e374]:
                - generic [ref=f2e375]:
                  - button "" [ref=f2e376] [cursor=pointer]
                  - button "" [ref=f2e378] [cursor=pointer]
            - row [ref=f2e381]:
              - cell "" [ref=f2e382]:
                - generic [ref=f2e385] [cursor=pointer]:
                  - checkbox "" [ref=f2e386]
                  - generic [ref=f2e387]: 
              - cell "Bharani5886" [ref=f2e389]
              - cell "ESS" [ref=f2e391]
              - cell "Bharani c" [ref=f2e393]
              - cell "Enabled" [ref=f2e395]
              - cell [ref=f2e397]:
                - generic [ref=f2e398]:
                  - button "" [ref=f2e399] [cursor=pointer]
                  - button "" [ref=f2e401] [cursor=pointer]
            - row [ref=f2e404]:
              - cell "" [ref=f2e405]:
                - generic [ref=f2e408] [cursor=pointer]:
                  - checkbox "" [ref=f2e409]
                  - generic [ref=f2e410]: 
              - cell "Bharani6369" [ref=f2e412]
              - cell "ESS" [ref=f2e414]
              - cell "Bharani c" [ref=f2e416]
              - cell "Enabled" [ref=f2e418]
              - cell [ref=f2e420]:
                - generic [ref=f2e421]:
                  - button "" [ref=f2e422] [cursor=pointer]
                  - button "" [ref=f2e424] [cursor=pointer]
            - row [ref=f2e427]:
              - cell "" [ref=f2e428]:
                - generic [ref=f2e431] [cursor=pointer]:
                  - checkbox "" [ref=f2e432]
                  - generic [ref=f2e433]: 
              - cell "Bharani8121" [ref=f2e435]
              - cell "ESS" [ref=f2e437]
              - cell "Bharani c" [ref=f2e439]
              - cell "Enabled" [ref=f2e441]
              - cell [ref=f2e443]:
                - generic [ref=f2e444]:
                  - button "" [ref=f2e445] [cursor=pointer]
                  - button "" [ref=f2e447] [cursor=pointer]
            - row [ref=f2e450]:
              - cell "" [ref=f2e451]:
                - generic [ref=f2e454] [cursor=pointer]:
                  - checkbox "" [ref=f2e455]
                  - generic [ref=f2e456]: 
              - cell "Bharani8155" [ref=f2e458]
              - cell "ESS" [ref=f2e460]
              - cell "Bharani c" [ref=f2e462]
              - cell "Enabled" [ref=f2e464]
              - cell [ref=f2e466]:
                - generic [ref=f2e467]:
                  - button "" [ref=f2e468] [cursor=pointer]
                  - button "" [ref=f2e470] [cursor=pointer]
            - row [ref=f2e473]:
              - cell "" [ref=f2e474]:
                - generic [ref=f2e477] [cursor=pointer]:
                  - checkbox "" [ref=f2e478]
                  - generic [ref=f2e479]: 
              - cell "Bharani8460" [ref=f2e481]
              - cell "ESS" [ref=f2e483]
              - cell "Bharani c" [ref=f2e485]
              - cell "Enabled" [ref=f2e487]
              - cell [ref=f2e489]:
                - generic [ref=f2e490]:
                  - button "" [ref=f2e491] [cursor=pointer]
                  - button "" [ref=f2e493] [cursor=pointer]
            - row [ref=f2e496]:
              - cell "" [ref=f2e497]:
                - generic [ref=f2e500] [cursor=pointer]:
                  - checkbox "" [ref=f2e501]
                  - generic [ref=f2e502]: 
              - cell "ess_johnDoe" [ref=f2e504]
              - cell "ESS" [ref=f2e506]
              - cell "John Doe" [ref=f2e508]
              - cell "Enabled" [ref=f2e510]
              - cell [ref=f2e512]:
                - generic [ref=f2e513]:
                  - button "" [ref=f2e514] [cursor=pointer]
                  - button "" [ref=f2e516] [cursor=pointer]
            - row [ref=f2e519]:
              - cell "" [ref=f2e520]:
                - generic [ref=f2e523] [cursor=pointer]:
                  - checkbox "" [ref=f2e524]
                  - generic [ref=f2e525]: 
              - cell "FMLName" [ref=f2e527]
              - cell "ESS" [ref=f2e529]
              - cell "Qwerty LName" [ref=f2e531]
              - cell "Enabled" [ref=f2e533]
              - cell [ref=f2e535]:
                - generic [ref=f2e536]:
                  - button "" [ref=f2e537] [cursor=pointer]
                  - button "" [ref=f2e539] [cursor=pointer]
            - row [ref=f2e542]:
              - cell "" [ref=f2e543]:
                - generic [ref=f2e546] [cursor=pointer]:
                  - checkbox "" [ref=f2e547]
                  - generic [ref=f2e548]: 
              - cell "FMLName1" [ref=f2e550]
              - cell "ESS" [ref=f2e552]
              - cell "FName LName" [ref=f2e554]
              - cell "Enabled" [ref=f2e556]
              - cell [ref=f2e558]:
                - generic [ref=f2e559]:
                  - button "" [ref=f2e560] [cursor=pointer]
                  - button "" [ref=f2e562] [cursor=pointer]
            - row [ref=f2e565]:
              - cell "" [ref=f2e566]:
                - generic [ref=f2e569] [cursor=pointer]:
                  - checkbox "" [ref=f2e570]
                  - generic [ref=f2e571]: 
              - cell "Geeta" [ref=f2e573]
              - cell "ESS" [ref=f2e575]
              - cell "Geeta M" [ref=f2e577]
              - cell "Enabled" [ref=f2e579]
              - cell [ref=f2e581]:
                - generic [ref=f2e582]:
                  - button "" [ref=f2e583] [cursor=pointer]
                  - button "" [ref=f2e585] [cursor=pointer]
            - row [ref=f2e588]:
              - cell "" [ref=f2e589]:
                - generic [ref=f2e592] [cursor=pointer]:
                  - checkbox "" [ref=f2e593]
                  - generic [ref=f2e594]: 
              - cell "Jobinsam@6742" [ref=f2e596]
              - cell "ESS" [ref=f2e598]
              - cell "Jobin Sam" [ref=f2e600]
              - cell "Enabled" [ref=f2e602]
              - cell [ref=f2e604]:
                - generic [ref=f2e605]:
                  - button "" [ref=f2e606] [cursor=pointer]
                  - button "" [ref=f2e608] [cursor=pointer]
            - row [ref=f2e611]:
              - cell "" [ref=f2e612]:
                - generic [ref=f2e615] [cursor=pointer]:
                  - checkbox "" [ref=f2e616]
                  - generic [ref=f2e617]: 
              - cell "johndoe1796402167905" [ref=f2e619]
              - cell "ESS" [ref=f2e621]
              - cell "John Doe" [ref=f2e623]
              - cell "Enabled" [ref=f2e625]
              - cell [ref=f2e627]:
                - generic [ref=f2e628]:
                  - button "" [ref=f2e629] [cursor=pointer]
                  - button "" [ref=f2e631] [cursor=pointer]
            - row [ref=f2e634]:
              - cell "" [ref=f2e635]:
                - generic [ref=f2e638] [cursor=pointer]:
                  - checkbox "" [ref=f2e639]
                  - generic [ref=f2e640]: 
              - cell "johndoe1796573502962" [ref=f2e642]
              - cell "ESS" [ref=f2e644]
              - cell "John Doe" [ref=f2e646]
              - cell "Enabled" [ref=f2e648]
              - cell [ref=f2e650]:
                - generic [ref=f2e651]:
                  - button "" [ref=f2e652] [cursor=pointer]
                  - button "" [ref=f2e654] [cursor=pointer]
            - row [ref=f2e657]:
              - cell "" [ref=f2e658]:
                - generic [ref=f2e661] [cursor=pointer]:
                  - checkbox "" [ref=f2e662]
                  - generic [ref=f2e663]: 
              - cell "johndoe1796573528590" [ref=f2e665]
              - cell "ESS" [ref=f2e667]
              - cell "John Doe" [ref=f2e669]
              - cell "Enabled" [ref=f2e671]
              - cell [ref=f2e673]:
                - generic [ref=f2e674]:
                  - button "" [ref=f2e675] [cursor=pointer]
                  - button "" [ref=f2e677] [cursor=pointer]
            - row [ref=f2e680]:
              - cell "" [ref=f2e681]:
                - generic [ref=f2e684] [cursor=pointer]:
                  - checkbox "" [ref=f2e685]
                  - generic [ref=f2e686]: 
              - cell "johndoe1796573564833" [ref=f2e688]
              - cell "ESS" [ref=f2e690]
              - cell "John Doe" [ref=f2e692]
              - cell "Enabled" [ref=f2e694]
              - cell [ref=f2e696]:
                - generic [ref=f2e697]:
                  - button "" [ref=f2e698] [cursor=pointer]
                  - button "" [ref=f2e700] [cursor=pointer]
            - row [ref=f2e703]:
              - cell "" [ref=f2e704]:
                - generic [ref=f2e707] [cursor=pointer]:
                  - checkbox "" [ref=f2e708]
                  - generic [ref=f2e709]: 
              - cell "nv0508194020" [ref=f2e711]
              - cell "ESS" [ref=f2e713]
              - cell "Auto NV0508194020" [ref=f2e715]
              - cell "Enabled" [ref=f2e717]
              - cell [ref=f2e719]:
                - generic [ref=f2e720]:
                  - button "" [ref=f2e721] [cursor=pointer]
                  - button "" [ref=f2e723] [cursor=pointer]
            - row [ref=f2e726]:
              - cell "" [ref=f2e727]:
                - generic [ref=f2e730] [cursor=pointer]:
                  - checkbox "" [ref=f2e731]
                  - generic [ref=f2e732]: 
              - cell "nv0508204472" [ref=f2e734]
              - cell "ESS" [ref=f2e736]
              - cell "Auto NV0508204472" [ref=f2e738]
              - cell "Enabled" [ref=f2e740]
              - cell [ref=f2e742]:
                - generic [ref=f2e743]:
                  - button "" [ref=f2e744] [cursor=pointer]
                  - button "" [ref=f2e746] [cursor=pointer]
            - row [ref=f2e749]:
              - cell "" [ref=f2e750]:
                - generic [ref=f2e753] [cursor=pointer]:
                  - checkbox "" [ref=f2e754]
                  - generic [ref=f2e755]: 
              - cell "nv0508308594" [ref=f2e757]
              - cell "ESS" [ref=f2e759]
              - cell "Auto NV0508308594" [ref=f2e761]
              - cell "Enabled" [ref=f2e763]
              - cell [ref=f2e765]:
                - generic [ref=f2e766]:
                  - button "" [ref=f2e767] [cursor=pointer]
                  - button "" [ref=f2e769] [cursor=pointer]
            - row [ref=f2e772]:
              - cell "" [ref=f2e773]:
                - generic [ref=f2e776] [cursor=pointer]:
                  - checkbox "" [ref=f2e777]
                  - generic [ref=f2e778]: 
              - cell "nv0841058545" [ref=f2e780]
              - cell "ESS" [ref=f2e782]
              - cell "Auto NV0841058545" [ref=f2e784]
              - cell "Enabled" [ref=f2e786]
              - cell [ref=f2e788]:
                - generic [ref=f2e789]:
                  - button "" [ref=f2e790] [cursor=pointer]
                  - button "" [ref=f2e792] [cursor=pointer]
            - row [ref=f2e795]:
              - cell "" [ref=f2e796]:
                - generic [ref=f2e799] [cursor=pointer]:
                  - checkbox "" [ref=f2e800]
                  - generic [ref=f2e801]: 
              - cell "nv0868025973" [ref=f2e803]
              - cell "ESS" [ref=f2e805]
              - cell "Auto NV0868025973" [ref=f2e807]
              - cell "Enabled" [ref=f2e809]
              - cell [ref=f2e811]:
                - generic [ref=f2e812]:
                  - button "" [ref=f2e813] [cursor=pointer]
                  - button "" [ref=f2e815] [cursor=pointer]
            - row [ref=f2e818]:
              - cell "" [ref=f2e819]:
                - generic [ref=f2e822] [cursor=pointer]:
                  - checkbox "" [ref=f2e823]
                  - generic [ref=f2e824]: 
              - cell "nv1157385947" [ref=f2e826]
              - cell "ESS" [ref=f2e828]
              - cell "Auto NV1157385947" [ref=f2e830]
              - cell "Enabled" [ref=f2e832]
              - cell [ref=f2e834]:
                - generic [ref=f2e835]:
                  - button "" [ref=f2e836] [cursor=pointer]
                  - button "" [ref=f2e838] [cursor=pointer]
            - row [ref=f2e841]:
              - cell "" [ref=f2e842]:
                - generic [ref=f2e845] [cursor=pointer]:
                  - checkbox "" [ref=f2e846]
                  - generic [ref=f2e847]: 
              - cell "nv1195859380" [ref=f2e849]
              - cell "ESS" [ref=f2e851]
              - cell "Auto NV1195859380" [ref=f2e853]
              - cell "Enabled" [ref=f2e855]
              - cell [ref=f2e857]:
                - generic [ref=f2e858]:
                  - button "" [ref=f2e859] [cursor=pointer]
                  - button "" [ref=f2e861] [cursor=pointer]
            - row [ref=f2e864]:
              - cell "" [ref=f2e865]:
                - generic [ref=f2e868] [cursor=pointer]:
                  - checkbox "" [ref=f2e869]
                  - generic [ref=f2e870]: 
              - cell "nv1200529878" [ref=f2e872]
              - cell "ESS" [ref=f2e874]
              - cell "Auto NV1200529878" [ref=f2e876]
              - cell "Enabled" [ref=f2e878]
              - cell [ref=f2e880]:
                - generic [ref=f2e881]:
                  - button "" [ref=f2e882] [cursor=pointer]
                  - button "" [ref=f2e884] [cursor=pointer]
            - row [ref=f2e887]:
              - cell "" [ref=f2e888]:
                - generic [ref=f2e891] [cursor=pointer]:
                  - checkbox "" [ref=f2e892]
                  - generic [ref=f2e893]: 
              - cell "nv1490793624" [ref=f2e895]
              - cell "ESS" [ref=f2e897]
              - cell "Auto NV1490793624" [ref=f2e899]
              - cell "Enabled" [ref=f2e901]
              - cell [ref=f2e903]:
                - generic [ref=f2e904]:
                  - button "" [ref=f2e905] [cursor=pointer]
                  - button "" [ref=f2e907] [cursor=pointer]
            - row [ref=f2e910]:
              - cell "" [ref=f2e911]:
                - generic [ref=f2e914] [cursor=pointer]:
                  - checkbox "" [ref=f2e915]
                  - generic [ref=f2e916]: 
              - cell "nv1513144270" [ref=f2e918]
              - cell "ESS" [ref=f2e920]
              - cell "Auto NV1513144270" [ref=f2e922]
              - cell "Enabled" [ref=f2e924]
              - cell [ref=f2e926]:
                - generic [ref=f2e927]:
                  - button "" [ref=f2e928] [cursor=pointer]
                  - button "" [ref=f2e930] [cursor=pointer]
            - row [ref=f2e933]:
              - cell "" [ref=f2e934]:
                - generic [ref=f2e937] [cursor=pointer]:
                  - checkbox "" [ref=f2e938]
                  - generic [ref=f2e939]: 
              - cell "nv1526323900" [ref=f2e941]
              - cell "ESS" [ref=f2e943]
              - cell "Auto NV1526323900" [ref=f2e945]
              - cell "Enabled" [ref=f2e947]
              - cell [ref=f2e949]:
                - generic [ref=f2e950]:
                  - button "" [ref=f2e951] [cursor=pointer]
                  - button "" [ref=f2e953] [cursor=pointer]
            - row [ref=f2e956]:
              - cell "" [ref=f2e957]:
                - generic [ref=f2e960] [cursor=pointer]:
                  - checkbox "" [ref=f2e961]
                  - generic [ref=f2e962]: 
              - cell "nv1805766101" [ref=f2e964]
              - cell "ESS" [ref=f2e966]
              - cell "Auto NV1805766101" [ref=f2e968]
              - cell "Enabled" [ref=f2e970]
              - cell [ref=f2e972]:
                - generic [ref=f2e973]:
                  - button "" [ref=f2e974] [cursor=pointer]
                  - button "" [ref=f2e976] [cursor=pointer]
            - row [ref=f2e979]:
              - cell "" [ref=f2e980]:
                - generic [ref=f2e983] [cursor=pointer]:
                  - checkbox "" [ref=f2e984]
                  - generic [ref=f2e985]: 
              - cell "nv1817260166" [ref=f2e987]
              - cell "ESS" [ref=f2e989]
              - cell "Auto NV1817260166" [ref=f2e991]
              - cell "Enabled" [ref=f2e993]
              - cell [ref=f2e995]:
                - generic [ref=f2e996]:
                  - button "" [ref=f2e997] [cursor=pointer]
                  - button "" [ref=f2e999] [cursor=pointer]
            - row [ref=f2e1002]:
              - cell "" [ref=f2e1003]:
                - generic [ref=f2e1006] [cursor=pointer]:
                  - checkbox "" [ref=f2e1007]
                  - generic [ref=f2e1008]: 
              - cell "nv1841347694" [ref=f2e1010]
              - cell "ESS" [ref=f2e1012]
              - cell "Auto NV1841347694" [ref=f2e1014]
              - cell "Enabled" [ref=f2e1016]
              - cell [ref=f2e1018]:
                - generic [ref=f2e1019]:
                  - button "" [ref=f2e1020] [cursor=pointer]
                  - button "" [ref=f2e1022] [cursor=pointer]
            - row [ref=f2e1025]:
              - cell "" [ref=f2e1026]:
                - generic [ref=f2e1029] [cursor=pointer]:
                  - checkbox "" [ref=f2e1030]
                  - generic [ref=f2e1031]: 
              - cell "nv2144570049" [ref=f2e1033]
              - cell "ESS" [ref=f2e1035]
              - cell "Auto NV2144570049" [ref=f2e1037]
              - cell "Enabled" [ref=f2e1039]
              - cell [ref=f2e1041]:
                - generic [ref=f2e1042]:
                  - button "" [ref=f2e1043] [cursor=pointer]
                  - button "" [ref=f2e1045] [cursor=pointer]
            - row [ref=f2e1048]:
              - cell "" [ref=f2e1049]:
                - generic [ref=f2e1052] [cursor=pointer]:
                  - checkbox "" [ref=f2e1053]
                  - generic [ref=f2e1054]: 
              - cell "nv2198023011" [ref=f2e1056]
              - cell "ESS" [ref=f2e1058]
              - cell "Auto NV2198023011" [ref=f2e1060]
              - cell "Enabled" [ref=f2e1062]
              - cell [ref=f2e1064]:
                - generic [ref=f2e1065]:
                  - button "" [ref=f2e1066] [cursor=pointer]
                  - button "" [ref=f2e1068] [cursor=pointer]
            - row [ref=f2e1071]:
              - cell "" [ref=f2e1072]:
                - generic [ref=f2e1075] [cursor=pointer]:
                  - checkbox "" [ref=f2e1076]
                  - generic [ref=f2e1077]: 
              - cell "nv2215556768" [ref=f2e1079]
              - cell "ESS" [ref=f2e1081]
              - cell "Auto NV2215556768" [ref=f2e1083]
              - cell "Enabled" [ref=f2e1085]
              - cell [ref=f2e1087]:
                - generic [ref=f2e1088]:
                  - button "" [ref=f2e1089] [cursor=pointer]
                  - button "" [ref=f2e1091] [cursor=pointer]
            - row [ref=f2e1094]:
              - cell "" [ref=f2e1095]:
                - generic [ref=f2e1098] [cursor=pointer]:
                  - checkbox "" [ref=f2e1099]
                  - generic [ref=f2e1100]: 
              - cell "nv2469972223" [ref=f2e1102]
              - cell "ESS" [ref=f2e1104]
              - cell "Auto NV2469972223" [ref=f2e1106]
              - cell "Enabled" [ref=f2e1108]
              - cell [ref=f2e1110]:
                - generic [ref=f2e1111]:
                  - button "" [ref=f2e1112] [cursor=pointer]
                  - button "" [ref=f2e1114] [cursor=pointer]
            - row [ref=f2e1117]:
              - cell "" [ref=f2e1118]:
                - generic [ref=f2e1121] [cursor=pointer]:
                  - checkbox "" [ref=f2e1122]
                  - generic [ref=f2e1123]: 
              - cell "nv2507641392" [ref=f2e1125]
              - cell "ESS" [ref=f2e1127]
              - cell "Auto NV2507641392" [ref=f2e1129]
              - cell "Enabled" [ref=f2e1131]
              - cell [ref=f2e1133]:
                - generic [ref=f2e1134]:
                  - button "" [ref=f2e1135] [cursor=pointer]
                  - button "" [ref=f2e1137] [cursor=pointer]
            - row [ref=f2e1140]:
              - cell "" [ref=f2e1141]:
                - generic [ref=f2e1144] [cursor=pointer]:
                  - checkbox "" [ref=f2e1145]
                  - generic [ref=f2e1146]: 
              - cell "nv2790987405" [ref=f2e1148]
              - cell "ESS" [ref=f2e1150]
              - cell "Auto NV2790987405" [ref=f2e1152]
              - cell "Enabled" [ref=f2e1154]
              - cell [ref=f2e1156]:
                - generic [ref=f2e1157]:
                  - button "" [ref=f2e1158] [cursor=pointer]
                  - button "" [ref=f2e1160] [cursor=pointer]
            - row [ref=f2e1163]:
              - cell "" [ref=f2e1164]:
                - generic [ref=f2e1167] [cursor=pointer]:
                  - checkbox "" [ref=f2e1168]
                  - generic [ref=f2e1169]: 
              - cell "nv3081576280" [ref=f2e1171]
              - cell "ESS" [ref=f2e1173]
              - cell "Auto NV3081576280" [ref=f2e1175]
              - cell "Enabled" [ref=f2e1177]
              - cell [ref=f2e1179]:
                - generic [ref=f2e1180]:
                  - button "" [ref=f2e1181] [cursor=pointer]
                  - button "" [ref=f2e1183] [cursor=pointer]
            - row [ref=f2e1186]:
              - cell "" [ref=f2e1187]:
                - generic [ref=f2e1190] [cursor=pointer]:
                  - checkbox "" [ref=f2e1191]
                  - generic [ref=f2e1192]: 
              - cell "nv3085501609" [ref=f2e1194]
              - cell "ESS" [ref=f2e1196]
              - cell "Auto NV3085501609" [ref=f2e1198]
              - cell "Enabled" [ref=f2e1200]
              - cell [ref=f2e1202]:
                - generic [ref=f2e1203]:
                  - button "" [ref=f2e1204] [cursor=pointer]
                  - button "" [ref=f2e1206] [cursor=pointer]
            - row [ref=f2e1209]:
              - cell "" [ref=f2e1210]:
                - generic [ref=f2e1213] [cursor=pointer]:
                  - checkbox "" [ref=f2e1214]
                  - generic [ref=f2e1215]: 
              - cell "nv3112997415" [ref=f2e1217]
              - cell "ESS" [ref=f2e1219]
              - cell "Auto NV3112997415" [ref=f2e1221]
              - cell "Enabled" [ref=f2e1223]
              - cell [ref=f2e1225]:
                - generic [ref=f2e1226]:
                  - button "" [ref=f2e1227] [cursor=pointer]
                  - button "" [ref=f2e1229] [cursor=pointer]
            - row [ref=f2e1232]:
              - cell "" [ref=f2e1233]:
                - generic [ref=f2e1236] [cursor=pointer]:
                  - checkbox "" [ref=f2e1237]
                  - generic [ref=f2e1238]: 
              - cell "nv3123715404" [ref=f2e1240]
              - cell "ESS" [ref=f2e1242]
              - cell "Auto NV3123715404" [ref=f2e1244]
              - cell "Enabled" [ref=f2e1246]
              - cell [ref=f2e1248]:
                - generic [ref=f2e1249]:
                  - button "" [ref=f2e1250] [cursor=pointer]
                  - button "" [ref=f2e1252] [cursor=pointer]
            - row [ref=f2e1255]:
              - cell "" [ref=f2e1256]:
                - generic [ref=f2e1259] [cursor=pointer]:
                  - checkbox "" [ref=f2e1260]
                  - generic [ref=f2e1261]: 
              - cell "nv3187416879" [ref=f2e1263]
              - cell "ESS" [ref=f2e1265]
              - cell "Auto NV3187416879" [ref=f2e1267]
              - cell "Enabled" [ref=f2e1269]
              - cell [ref=f2e1271]:
                - generic [ref=f2e1272]:
                  - button "" [ref=f2e1273] [cursor=pointer]
                  - button "" [ref=f2e1275] [cursor=pointer]
            - row [ref=f2e1278]:
              - cell "" [ref=f2e1279]:
                - generic [ref=f2e1282] [cursor=pointer]:
                  - checkbox "" [ref=f2e1283]
                  - generic [ref=f2e1284]: 
              - cell "nv3449133904" [ref=f2e1286]
              - cell "ESS" [ref=f2e1288]
              - cell "Auto NV3449133904" [ref=f2e1290]
              - cell "Enabled" [ref=f2e1292]
              - cell [ref=f2e1294]:
                - generic [ref=f2e1295]:
                  - button "" [ref=f2e1296] [cursor=pointer]
                  - button "" [ref=f2e1298] [cursor=pointer]
            - row [ref=f2e1301]:
              - cell "" [ref=f2e1302]:
                - generic [ref=f2e1305] [cursor=pointer]:
                  - checkbox "" [ref=f2e1306]
                  - generic [ref=f2e1307]: 
              - cell "nv3511877402" [ref=f2e1309]
              - cell "ESS" [ref=f2e1311]
              - cell "Auto NV3511877402" [ref=f2e1313]
              - cell "Enabled" [ref=f2e1315]
              - cell [ref=f2e1317]:
                - generic [ref=f2e1318]:
                  - button "" [ref=f2e1319] [cursor=pointer]
                  - button "" [ref=f2e1321] [cursor=pointer]
            - row [ref=f2e1324]:
              - cell "" [ref=f2e1325]:
                - generic [ref=f2e1328] [cursor=pointer]:
                  - checkbox "" [ref=f2e1329]
                  - generic [ref=f2e1330]: 
              - cell "nv3537289975" [ref=f2e1332]
              - cell "ESS" [ref=f2e1334]
              - cell "Auto NV3537289975" [ref=f2e1336]
              - cell "Enabled" [ref=f2e1338]
              - cell [ref=f2e1340]:
                - generic [ref=f2e1341]:
                  - button "" [ref=f2e1342] [cursor=pointer]
                  - button "" [ref=f2e1344] [cursor=pointer]
            - row [ref=f2e1347]:
              - cell "" [ref=f2e1348]:
                - generic [ref=f2e1351] [cursor=pointer]:
                  - checkbox "" [ref=f2e1352]
                  - generic [ref=f2e1353]: 
              - cell "nv3723729570" [ref=f2e1355]
              - cell "ESS" [ref=f2e1357]
              - cell "Auto NV3723729570" [ref=f2e1359]
              - cell "Enabled" [ref=f2e1361]
              - cell [ref=f2e1363]:
                - generic [ref=f2e1364]:
                  - button "" [ref=f2e1365] [cursor=pointer]
                  - button "" [ref=f2e1367] [cursor=pointer]
            - row [ref=f2e1370]:
              - cell "" [ref=f2e1371]:
                - generic [ref=f2e1374] [cursor=pointer]:
                  - checkbox "" [ref=f2e1375]
                  - generic [ref=f2e1376]: 
              - cell "nv3789539154" [ref=f2e1378]
              - cell "ESS" [ref=f2e1380]
              - cell "Auto NV3789539154" [ref=f2e1382]
              - cell "Enabled" [ref=f2e1384]
              - cell [ref=f2e1386]:
                - generic [ref=f2e1387]:
                  - button "" [ref=f2e1388] [cursor=pointer]
                  - button "" [ref=f2e1390] [cursor=pointer]
        - navigation "Pagination Navigation" [ref=f2e1393]:
          - list [ref=f2e1394]:
            - listitem [ref=f2e1395]:
              - button "1" [ref=f2e1396] [cursor=pointer]
            - listitem [ref=f2e1397]:
              - button "2" [ref=f2e1398] [cursor=pointer]
            - listitem [ref=f2e1399]:
              - button "3" [ref=f2e1400] [cursor=pointer]
            - listitem [ref=f2e1401]:
              - button "" [ref=f2e1402] [cursor=pointer]
    - generic [ref=f2e1404]:
      - paragraph [ref=f2e1405]: OrangeHRM OS 5.9.1
      - paragraph [ref=f2e1406]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=f2e1407] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
  147 | })*/
  148 | 
  149 | /*test('validating with username only', async({page})=>{
  150 | 
  151 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  152 | 
  153 |     async function usernameOnly(){
  154 | 
  155 |         await page.locator('input[name="username"]').fill('Admin')
  156 | 
  157 |         await page.locator('input[type="password"]').fill('')
  158 | 
  159 |         await page.locator('button[type="submit"]').click()
  160 | 
  161 |         const errmsg= page.getByText('Required')
  162 | 
  163 |         await expect(errmsg).toHaveCount(1)
  164 |         await expect(errmsg).toBeVisible()
  165 |         await expect(errmsg).toHaveText('Required')
  166 |     }
  167 |     
  168 |     await usernameOnly()
  169 | })*/
  170 | 
  171 | /*test('validating with password only', async({page})=>{
  172 | 
  173 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  174 | 
  175 |     async function passwordOnly(){
  176 | 
  177 |         await page.locator('input[type="password"]').fill('admin123')
  178 | 
  179 |         await page.locator('button[type="submit"]').click()
  180 | 
  181 |         const errmsg= page.getByText('Required')
  182 | 
  183 |         await expect(errmsg).toHaveCount(1)
  184 |         await expect(errmsg).toBeVisible()
  185 |         await expect(errmsg).toHaveText('Required')    
  186 |     }
  187 |     await passwordOnly()
  188 | })*/
  189 | 
  190 | /*test('verifying dashboard after login', async({page})=>{
  191 | 
  192 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  193 | 
  194 |     async function validlogin(){
  195 | 
  196 |         await page.locator('input[name="username"]').fill('Admin')
  197 |         await page.locator('input[type="password"]').fill('admin123')
  198 |         await page.locator('button[type="submit"]').click()
  199 | 
  200 |         await expect(page).toHaveURL(/dashboard/)
  201 |     }
  202 |     await validlogin()
  203 | 
  204 |     async function dashBoard(){
  205 | 
  206 |         const heading= page.getByText('Dashboard').first()
  207 | 
  208 |         const admin=page.getByRole('link',{name:'Admin'})
  209 | 
  210 |         const pim=page.getByRole('link',{name:'PIM'})
  211 | 
  212 |         const leave=page.getByRole('link',{name:'Leave'})
  213 | 
  214 |         await expect(heading).toBeVisible()
  215 |         await expect(admin).toBeVisible()
  216 |         await expect(pim).toBeVisible()
  217 |         await expect(leave).toBeVisible()
  218 |         
  219 |     }
  220 |     await dashBoard()
  221 | })*/
  222 | 
  223 | test('Verify admin module navigation', async({page})=>{
  224 | 
  225 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  226 |     
  227 |     async function validlogin(){
  228 | 
  229 |         await page.locator('input[name="username"]').fill('Admin')
  230 |         await page.locator('input[type="password"]').fill('admin123')
  231 |         await page.locator('button[type="submit"]').click()
  232 | 
  233 |         await expect(page).toHaveURL(/dashboard/)
  234 |     }
  235 |     await validlogin()
  236 | 
  237 |     async function adminMenu(){
  238 | 
  239 |         await page.getByRole('link',{name:'Admin'}).click()
  240 | 
  241 |         await expect(page).toHaveURL(/admin/)
  242 | 
  243 |         const heading=await page.getByText('System Users')
  244 |         
  245 |         await expect(heading).toBeVisible()
  246 | 
> 247 |         await page.waitForSelector('.oxd-input oxd-input--active')
      |                    ^ Error: page.waitForSelector: Test timeout of 30000ms exceeded.
  248 |         const username= page.locator('.oxd-input oxd-input--active').nth(1)
  249 |         
  250 |         await expect(username).toBeEnabled()
  251 | 
  252 | 
  253 | 
  254 |     }
  255 |     await adminMenu()
  256 | })
```