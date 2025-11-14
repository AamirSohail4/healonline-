export const TimeSlout = () => {
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Add DOCTOR TIME SLOT</h4>
            <div className="btn_eidit">
              <br />

              <a href="docterProfile" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Docter Profile List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">
              Dashboard/DOCTOR TIME SLOT
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <form>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">
                        Slots Time (In Minute)
                        <span className="text-danger">*</span>
                      </label>
                      <div className="select_slote">
                        <div>
                          <select className="custom-select">
                            <option value="1">00</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                            <option value="11">11</option>
                            <option value="12">12</option>
                            <option value="13">13</option>
                            <option value="14">14</option>
                            <option value="15">15</option>
                            <option value="16">16</option>
                            <option value="17">17</option>
                            <option value="18">18</option>
                            <option value="19">19</option>
                            <option value="20">20</option>
                            <option value="21">21</option>
                            <option value="22">22</option>
                            <option value="23">23</option>
                            <option value="24">24</option>
                            <option value="25">25</option>
                            <option value="26">26</option>
                            <option value="27">27</option>
                            <option value="28">28</option>
                            <option value="29">29</option>
                            <option value="30">30</option>
                            <option value="31">31</option>
                            <option value="32">32</option>
                            <option value="33">33</option>
                            <option value="34">34</option>
                            <option value="35">35</option>
                            <option value="36">36</option>
                            <option value="37">37</option>
                            <option value="38">38</option>
                            <option value="39">39</option>
                            <option value="40">40</option>
                            <option value="41">41</option>
                            <option value="42">42</option>
                            <option value="43">43</option>
                            <option value="44">44</option>
                            <option value="45">45</option>
                            <option value="46">46</option>
                            <option value="47">47</option>
                            <option value="48">48</option>
                            <option value="49">49</option>
                            <option value="50">50</option>
                            <option value="51">51</option>
                            <option value="52">52</option>
                            <option value="53">53</option>
                            <option value="54">54</option>
                            <option value="55">55</option>
                            <option value="56">56</option>
                            <option value="57">57</option>
                            <option value="58">58</option>
                            <option value="59">59</option>
                            <option value="60">60</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-5">
                      <div className="repeater mb-4">
                        <div data-repeater-list="TimeSlot" className="mb-3">
                          <label>
                            Available Time
                            <span className="text-danger">*</span>
                          </label>
                          <div data-repeater-item="" className="mb-3 row">
                            <div className="col-md-5 col-6">
                              <label className="label-control">From:</label>
                              <input
                                type="time"
                                name="TimeSlot[0][from]"
                                className="form-control timecount"
                                placeholder="From time"
                              />
                            </div>
                            <div className="col-md-5 col-6">
                              <label className="label-control">To:</label>
                              <input
                                type="time"
                                name="TimeSlot[0][to]"
                                className="form-control"
                                placeholder="To time"
                              />
                            </div>
                            <div className="col-md-2 col-4"></div>
                          </div>
                        </div>
                        <p className="para error d-none"></p>
                        <input
                          data-repeater-create=""
                          type="button"
                          className="btn btn-primary"
                          value="Add Time"
                        />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
